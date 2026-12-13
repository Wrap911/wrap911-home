#!/usr/bin/env python3
"""Prepare and submit WRAP 911 iOS 1.7 (build 43) for App Review. Gerardo approved: "confirm Apple review after all done".

Creates version 1.7 (or reuses it if editable), copies 1.6 metadata, sets What's New,
attaches build 43, replaces slot 06 on iPhone 6.7 and iPad 13 with the new-price
screenshots, attaches the 7-Day Free Trial IAP, and submits. Release AFTER_APPROVAL.
Never changes versions 1.1 to 1.6 or IAP prices. Does not print API keys.
MODE=prepare stops before submitting. MODE=submit does everything and submits.
"""
from __future__ import annotations
import hashlib, os, re, struct, sys, time
import jwt, requests

MODE = os.environ.get("MODE", "prepare")
APP_ID = "6816763473"
BASE = "https://api.appstoreconnect.apple.com"
V16 = "2d14a719-0a60-4a95-88bf-0dd334a61cb4"
BUILD_ID = "c581f51e-f1fa-4495-9712-187ebacfb409"  # build 43, train 1.7
TRIAL_IAP = "6846824202"
TRIAL_VERSION = "64a30348-5e1e-49f5-b3ee-23ed215f7bdc"
WHATS_NEW = "Try every feature free for 7 days. New lower prices."
RELEASE = "AFTER_APPROVAL"
SHOTS = {
    "APP_IPHONE_67": ("appstore/screenshots-1.7/iphone-6.9/06-pricing.png", (1320, 2868), "613e2ba645a3454e09e99a69519e181b"),
    "APP_IPAD_PRO_3GEN_129": ("appstore/screenshots-1.7/ipad-13/06-pricing.png", (2064, 2752), "902552190cc326c78619118b22f8b6fa"),
}
PROTECTED = {V16, "d6eabc1d-a0f9-4aba-ad2e-42b81caf3a49", "86aff044-f27b-4598-b500-447d049b5825",
             "e5861b53-2ce6-482d-95e0-39ce3e46ea77", "600c93dd-0a49-4a1a-9d7c-3c402dadc446", "ad69dc48-d34b-45e6-bd4a-41e4ec9f1ecd"}
EDITABLE = {"PREPARE_FOR_SUBMISSION", "READY_FOR_REVIEW", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED", "INVALID_BINARY", "WAITING_FOR_EXPORT_COMPLIANCE"}
DONE = {"WAITING_FOR_REVIEW", "IN_REVIEW", "COMPLETE"}

def pem():
    body = re.sub(r"-----(BEGIN|END) PRIVATE KEY-----", "", os.environ["RAW"])
    body = re.sub(r"[^A-Za-z0-9+/=]", "", body)
    return "-----BEGIN PRIVATE KEY-----\n" + "\n".join(body[i:i+64] for i in range(0, len(body), 64)) + "\n-----END PRIVATE KEY-----\n"

def token():
    t = jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": int(time.time()), "exp": int(time.time()) + 1100, "aud": "appstoreconnect-v1"}, pem(), algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"]})
    return t.decode() if isinstance(t, bytes) else t

def err_text(p):
    rows = (p or {}).get("errors") or []
    return " | ".join(" ".join(str(r.get(k) or "") for k in ("status", "code", "title", "detail")).strip() for r in rows) if rows else str(p)[:600]

def call(method, path, params=None, body=None):
    clean = path.split("?", 1)[0]
    if method != "GET":
        for vid in PROTECTED:
            if vid in clean or (body is not None and vid in str(body)):
                raise SystemExit("refusing to change protected version " + vid)
        if any(x in clean for x in ("inAppPurchasePriceSchedules", "inAppPurchasePrices", "appAvailabilities", "appPriceSchedules", "betaGroups", "betaAppReview")):
            raise SystemExit("refusing " + method + " " + clean)
    if method == "DELETE" and not clean.startswith("appScreenshots/"):
        raise SystemExit("refusing DELETE " + clean)
    url = path if path.startswith("http") else BASE + (path if path.startswith("/v") else "/v1/" + path.lstrip("/"))
    for n in range(4):
        headers = {"Authorization": "Bearer " + token()}
        if body is not None: headers["Content-Type"] = "application/json"
        try:
            r = requests.request(method, url, headers=headers, params=params, json=body, timeout=90)
            break
        except requests.RequestException as e:
            if method != "GET" and n == 0: print("network error on write", method, clean, e.__class__.__name__)
            time.sleep(6)
    else:
        raise SystemExit("network failure " + method + " " + clean)
    if r.status_code in (401, 429, 500, 502, 503, 504) and method == "GET":
        for n in range(4):
            time.sleep(6)
            r = requests.request(method, url, headers={"Authorization": "Bearer " + token()}, params=params, timeout=90)
            if r.status_code not in (401, 429, 500, 502, 503, 504): break
    if r.status_code == 204 or not r.content: return r.status_code, {}
    try: p = r.json()
    except ValueError: p = {"raw": r.text[:400]}
    if r.status_code >= 400: print(f"HTTP {r.status_code} {method} {clean} {err_text(p)[:600]}")
    return r.status_code, p

def pages(path, params=None):
    items, query, guard = [], dict(params or {}), 0
    while path and guard < 12:
        guard += 1
        s, p = call("GET", path, params=query)
        if s >= 400: return items
        items.extend(p.get("data") or [])
        nxt = (p.get("links") or {}).get("next") or ""
        path, query = (nxt, None) if nxt else ("", None)
    return items

def stop(msg): raise SystemExit("STOP: " + msg)

def versions():
    return pages(f"apps/{APP_ID}/appStoreVersions", {"limit": 20, "filter[platform]": "IOS"})

def vstate(vid):
    s, p = call("GET", f"appStoreVersions/{vid}")
    return ((p.get("data") or {}).get("attributes") or {})

def en_us(locs):
    return next((l for l in locs if (l.get("attributes") or {}).get("locale") == "en-US"), None)

def check_build():
    s, p = call("GET", f"builds/{BUILD_ID}", params={"fields[builds]": "version,processingState,usesNonExemptEncryption"})
    a = (p.get("data") or {}).get("attributes") or {}
    s, t = call("GET", f"builds/{BUILD_ID}/preReleaseVersion")
    train = ((t.get("data") or {}).get("attributes") or {}).get("version")
    print(f"BUILD {a.get('version')} train {train} state {a.get('processingState')} enc {a.get('usesNonExemptEncryption')}")
    if str(a.get("version")) != "43" or train != "1.7" or a.get("processingState") != "VALID":
        stop("build 43 is not VALID on train 1.7")

def check_files():
    for dt, (path, size, md5) in SHOTS.items():
        data = open(path, "rb").read()
        w, h = struct.unpack(">II", data[16:24])
        if (w, h) != size or data[25] != 2 or hashlib.md5(data).hexdigest() != md5:
            stop(f"screenshot file {path} does not match expected size/md5")
    print("screenshot files verified")

def find_or_create():
    rows = versions()
    for v in rows:
        a = v["attributes"]
        print(f"version {a['versionString']} {v['id']} {a.get('appStoreState')} {a.get('releaseType')}")
    for v in rows:
        if v["attributes"]["versionString"] == "1.7":
            if v["attributes"].get("appStoreState") not in EDITABLE:
                stop(f"version 1.7 exists in state {v['attributes'].get('appStoreState')}")
            print("reusing version 1.7", v["id"]); return v["id"]
    for v in rows:
        if v["attributes"].get("appStoreState") in EDITABLE:
            stop(f"editable version {v['attributes']['versionString']} is in the way")
    if vstate(V16).get("appStoreState") != "READY_FOR_SALE":
        stop("1.6 is not live")
    s, p = call("POST", "appStoreVersions", body={"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": "1.7", "releaseType": RELEASE}, "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}})
    if s >= 400 or not (p.get("data") or {}).get("id"): stop("could not create version 1.7: " + err_text(p))
    print("created version 1.7", p["data"]["id"])
    time.sleep(10)
    return p["data"]["id"]

LOC_FIELDS = ("description", "keywords", "marketingUrl", "promotionalText", "supportUrl")

def copy_metadata(vid):
    src = vstate(V16)
    attrs = {}
    if src.get("copyright"): attrs["copyright"] = src["copyright"]
    if src.get("releaseType") != RELEASE: attrs["releaseType"] = RELEASE
    if attrs or vstate(vid).get("releaseType") != RELEASE:
        attrs["releaseType"] = RELEASE
        s, p = call("PATCH", f"appStoreVersions/{vid}", body={"data": {"type": "appStoreVersions", "id": vid, "attributes": attrs}})
        print("version attributes set", attrs, s)
    a16 = en_us(pages(f"appStoreVersions/{V16}/appStoreVersionLocalizations", {"limit": 20}))["attributes"]
    tgt = en_us(pages(f"appStoreVersions/{vid}/appStoreVersionLocalizations", {"limit": 20}))
    if not tgt: stop("1.7 has no en-US localization")
    want = {k: a16.get(k) for k in LOC_FIELDS if a16.get(k) is not None}
    want["whatsNew"] = WHATS_NEW
    for k, v in want.items():
        if isinstance(v, str) and ("\u2014" in v): stop(f"{k} contains an em dash")
    s, p = call("PATCH", f"appStoreVersionLocalizations/{tgt['id']}", body={"data": {"type": "appStoreVersionLocalizations", "id": tgt["id"], "attributes": want}})
    if s >= 400: stop("could not set 1.7 metadata")
    s, p = call("GET", f"appStoreVersionLocalizations/{tgt['id']}")
    fa = p["data"]["attributes"]
    for k, v in want.items():
        ok = str(fa.get(k) or "").strip() == str(v or "").strip()
        print(f"metadata {k}: {'matches 1.6' if k != 'whatsNew' else 'set'} = {ok} {repr(fa.get(k))[:120]}")
        if not ok: stop(f"metadata {k} did not stick")
    # review details
    r16 = {}
    for n in range(4):
        s, d16 = call("GET", f"appStoreVersions/{V16}/appStoreReviewDetail")
        r16 = d16.get("data") or {}
        if r16.get("id"): break
        time.sleep(8)
    if not r16.get("id"): stop("could not read 1.6 review details")
    if r16.get("id"):
        ra = {k: v for k, v in (r16.get("attributes") or {}).items() if v is not None and k in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail", "demoAccountName", "demoAccountPassword", "demoAccountRequired", "notes")}
        s, d17 = call("GET", f"appStoreVersions/{vid}/appStoreReviewDetail")
        r17 = d17.get("data") or {}
        if r17.get("id"):
            s, p = call("PATCH", f"appStoreReviewDetails/{r17['id']}", body={"data": {"type": "appStoreReviewDetails", "id": r17["id"], "attributes": ra}})
        else:
            s, p = call("POST", "appStoreReviewDetails", body={"data": {"type": "appStoreReviewDetails", "attributes": ra, "relationships": {"appStoreVersion": {"data": {"type": "appStoreVersions", "id": vid}}}}})
        print("review details copied from 1.6 ->", s)

def attach_build(vid):
    s, p = call("PATCH", f"appStoreVersions/{vid}", body={"data": {"type": "appStoreVersions", "id": vid, "relationships": {"build": {"data": {"type": "builds", "id": BUILD_ID}}}}})
    s, a = call("GET", f"appStoreVersions/{vid}/build")
    got = a.get("data") or {}
    print(f"attached build {(got.get('attributes') or {}).get('version')} {got.get('id')}")
    if got.get("id") != BUILD_ID: stop("build 43 not attached")

def download(sh):
    ia = (sh.get("attributes") or {}).get("imageAsset") or {}
    if not ia.get("templateUrl"): return b""
    url = ia["templateUrl"].replace("{w}", str(ia["width"])).replace("{h}", str(ia["height"])).replace("{f}", "png")
    for n in range(5):
        try:
            d = requests.get(url, timeout=90).content
            if d[:8] == b"\x89PNG\r\n\x1a\n" or d[:2] == b"\xff\xd8": return d
        except requests.RequestException: pass
        time.sleep(5)
    return b""

def shot_sets(vid):
    out = {}
    loc = en_us(pages(f"appStoreVersions/{vid}/appStoreVersionLocalizations", {"limit": 20}))
    for ss in pages(f"appStoreVersionLocalizations/{loc['id']}/appScreenshotSets", {"limit": 20}):
        out[ss["attributes"]["screenshotDisplayType"]] = ss["id"]
    return out

def shots_of(set_id):
    return pages(f"appScreenshotSets/{set_id}/appScreenshots", {"limit": 20})

def report_shots(vid, label):
    os.makedirs("out", exist_ok=True)
    res = {}
    for dt, sid in shot_sets(vid).items():
        rows = shots_of(sid)
        info = []
        for n, sh in enumerate(rows, 1):
            data = download(sh)
            st = ((sh.get("attributes") or {}).get("assetDeliveryState") or {}).get("state")
            info.append((n, (sh.get("attributes") or {}).get("fileName"), hashlib.md5(data).hexdigest() if data else "?", st, sh["id"]))
            if data: open(f"out/{label}_{dt}_{n:02d}_{(sh.get('attributes') or {}).get('fileName')}", "wb").write(data)
        res[dt] = info
        for i in info: print(f"SHOTS {label} {dt} {i[0]} {i[1]} md5 {i[2]} {i[3]}")
    return res

def upload(set_id, path):
    data = open(path, "rb").read()
    s, p = call("POST", "appScreenshots", body={"data": {"type": "appScreenshots", "attributes": {"fileName": "06-pricing.png", "fileSize": len(data)}, "relationships": {"appScreenshotSet": {"data": {"type": "appScreenshotSets", "id": set_id}}}}})
    if s >= 400: stop("could not reserve screenshot")
    sid = p["data"]["id"]
    for op in (p["data"].get("attributes") or {}).get("uploadOperations") or []:
        h = {x["name"]: x["value"] for x in op.get("requestHeaders") or []}
        off = int(op.get("offset") or 0); ln = op.get("length")
        chunk = data[off:] if ln is None else data[off:off + int(ln)]
        r = requests.request(op.get("method") or "PUT", op["url"], headers=h, data=chunk, timeout=180)
        if r.status_code not in (200, 201, 204): stop("upload failed " + str(r.status_code))
    s, p = call("PATCH", f"appScreenshots/{sid}", body={"data": {"type": "appScreenshots", "id": sid, "attributes": {"uploaded": True, "sourceFileChecksum": hashlib.md5(data).hexdigest()}}})
    if s >= 400: stop("could not commit screenshot")
    for n in range(40):
        s, p = call("GET", f"appScreenshots/{sid}")
        st = (((p.get("data") or {}).get("attributes") or {}).get("assetDeliveryState") or {}).get("state")
        if st == "COMPLETE": return sid
        if st == "FAILED": stop("screenshot processing failed")
        time.sleep(5)
    stop("screenshot did not finish processing")

def fname(sh):
    return str((sh.get("attributes") or {}).get("fileName") or "")

def replace_slot6(vid):
    """Same approach as asc-shots-pricing.py: delete the old 06 first, upload the new one, then order."""
    sets17 = shot_sets(vid)
    for dt, (path, size, md5) in SHOTS.items():
        if dt not in sets17: stop(f"1.7 has no {dt} screenshot set")
        sid = sets17[dt]
        rows = shots_of(sid)
        md5s = [hashlib.md5(download(r)).hexdigest() for r in rows]
        print(f"{dt} before: {len(rows)} shots " + str([(fname(r), m) for r, m in zip(rows, md5s)]))
        if len(rows) == 6 and fname(rows[5]).startswith("06") and same_as_file(rows[5]["id"], path, dt):
            print(f"{dt} slot 06 already new"); continue
        kept = {}
        for r in rows:
            for pfx in ("01", "02", "03", "04", "05"):
                if fname(r).startswith(pfx): kept[pfx] = r["id"]
        if len(kept) != 5: stop(f"{dt} is missing one of slots 01 to 05: {[fname(r) for r in rows]}")
        keep_ids = set(kept.values())
        new_ids = [r["id"] for r in rows if r["id"] not in keep_ids and fname(r).startswith("06") and same_as_file(r["id"], path, dt)]
        for r in rows:
            if r["id"] in keep_ids or r["id"] in new_ids[:1]: continue
            s, p = call("DELETE", f"appScreenshots/{r['id']}")
            print(f"deleted {fname(r)} {r['id']} -> {s}")
            if s not in (200, 202, 204, 404): stop("could not delete old screenshot " + r["id"])
        new_id = new_ids[0] if new_ids else upload(sid, path)
        order = [kept[p] for p in ("01", "02", "03", "04", "05")] + [new_id]
        s, p = call("PATCH", f"appScreenshotSets/{sid}/relationships/appScreenshots", body={"data": [{"type": "appScreenshots", "id": i} for i in order]})
        print("order ->", s)
        if s >= 400: stop("could not order screenshots")
    time.sleep(5)

PIX = {}
_dl_cache = {}

def similar(id16, id17, dt, slot):
    out = []
    for sid in (id16, id17):
        s, p = call("GET", f"appScreenshots/{sid}")
        data = download(p.get("data") or {})
        out.append(data)
    try:
        from PIL import Image
        import io
        ims = [Image.open(io.BytesIO(d)).convert("RGB") for d in out]
        if ims[0].size != ims[1].size: print(f"compare {dt} {slot}: size differs"); return False
        a, b = ims
        pa, pb = a.tobytes(), b.tobytes()
        diff = sum(1 for i in range(0, len(pa), 3) if pa[i:i+3] != pb[i:i+3])
        total = len(pa) // 3
        print(f"compare {dt} slot {slot}: {diff} of {total} pixels differ")
        return diff <= total * 0.002
    except ImportError:
        same = out[0] == out[1]
        print(f"compare {dt} slot {slot}: bytes equal {same}")
        return same

def same_as_file(shot_id, path, dt):
    s, p = call("GET", f"appScreenshots/{shot_id}")
    data = download(p.get("data") or {})
    from PIL import Image
    import io
    a = Image.open(path).convert("RGB"); b = Image.open(io.BytesIO(data)).convert("RGB")
    if a.size != b.size: print(f"slot 06 {dt}: size differs {a.size} {b.size}"); return False
    pa, pb = a.tobytes(), b.tobytes()
    diff = sum(1 for i in range(0, len(pa), 3) if pa[i:i+3] != pb[i:i+3])
    total = len(pa) // 3
    print(f"slot 06 {dt}: {diff} of {total} pixels differ from the new local file")
    return diff <= total * 0.002

def verify_shots(vid):
    s16 = report_shots(V16, "1.6")
    s17 = report_shots(vid, "1.7")
    for dt, (path, size, md5) in SHOTS.items():
        a, b = s16.get(dt, []), s17.get(dt, [])
        if len(b) != 6: stop(f"1.7 {dt} has {len(b)} shots")
        for k in range(5):
            if str(a[k][1]) != str(b[k][1]): stop(f"1.7 {dt} slot {k+1} file name differs from 1.6")
            sim = similar(a[k][4], b[k][4], dt, k + 1)
            if not sim: stop(f"1.7 {dt} slot {k+1} image differs from 1.6")
        if not same_as_file(b[5][4], path, dt): stop(f"1.7 {dt} slot 06 is not the new screenshot")
        if any(x[3] != "COMPLETE" for x in b): stop(f"1.7 {dt} has a screenshot not COMPLETE")
        print(f"verified {dt}: slots 1-5 same as 1.6, slot 06 new")
    extra = set(s17) - set(SHOTS)
    for dt in extra: print(f"note: 1.7 also has set {dt} with {len(s17[dt])} shots")

def submissions():
    return pages("reviewSubmissions", {"filter[app]": APP_ID, "limit": 20})

def item_targets(iid):
    rel = {}
    for name in ("appStoreVersion", "inAppPurchaseVersion"):
        s, p = call("GET", f"reviewSubmissionItems/{iid}/relationships/{name}")
        d = p.get("data") if isinstance(p, dict) else None
        if isinstance(d, dict) and d.get("id"): rel[name] = d["id"]
    return rel

def items(sub):
    out = []
    for x in pages(f"reviewSubmissions/{sub}/items", {"limit": 50}):
        rel = {k: (v.get("data") or {}).get("id") for k, v in (x.get("relationships") or {}).items() if isinstance(v, dict) and isinstance(v.get("data"), dict)}
        if not rel: rel = item_targets(x["id"])
        out.append((x["id"], (x.get("attributes") or {}).get("state"), rel))
    return out

def add_item(sub, rel_name, rel_type, rid):
    s, p = call("POST", "reviewSubmissionItems", body={"data": {"type": "reviewSubmissionItems", "relationships": {"reviewSubmission": {"data": {"type": "reviewSubmissions", "id": sub}}, rel_name: {"data": {"type": rel_type, "id": rid}}}}})
    d = err_text(p) if s >= 400 else ""
    print(f"add {rel_name} {rid} -> {s} {d[:300]}")
    return s in (200, 201) or ("already" in d.lower() and "another" not in d.lower())

ADDED = {}

def submit(vid):
    draft = None
    for r in submissions():
        a = r["attributes"]
        its = items(r["id"]) if a.get("state") in ("READY_FOR_REVIEW", "UNRESOLVED_ISSUES") else []
        print(f"submission {r['id']} {a.get('state')} submitted {a.get('submittedDate')} items {[(i[1], i[2]) for i in its]}")
        if a.get("state") == "READY_FOR_REVIEW" and not a.get("submittedDate") and draft is None:
            foreign = [i for i in its if i[2] and vid not in str(i[2]) and TRIAL_VERSION not in str(i[2]) and TRIAL_IAP not in str(i[2])]
            unknown = [i for i in its if not i[2]]
            if unknown and len(its) > 2: foreign = foreign or unknown
            if foreign:
                print("draft has unrelated items; not using it"); continue
            draft = r
    if draft is None:
        s, p = call("POST", "reviewSubmissions", body={"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}})
        if s >= 400: stop("could not create review submission")
        draft = p["data"]; print("created submission", draft["id"])
    sub = draft["id"]
    for rel_name, rel_type, rid, label in (("appStoreVersion", "appStoreVersions", vid, "version 1.7"), ("inAppPurchaseVersion", "inAppPurchaseVersions", TRIAL_VERSION, "trial IAP")):
        ok = False
        for n in range(1, 7):
            have = items(sub)
            if any(rid in str(i[2]) for i in have): ok = True; break
            if add_item(sub, rel_name, rel_type, rid):
                ok = True; ADDED["v" if rel_name == "appStoreVersion" else "t"] = True; break
            print(f"{label}: attempt {n} failed; waiting 45s"); time.sleep(45)
        if not ok: stop(f"could not add {label} to the submission; nothing submitted")
    have = items(sub)
    print("draft items before submit:", [(i[1], i[2]) for i in have])
    # Apple's item list often omits relationship ids; confirm each item by reading its relationship links.
    found_v = found_t = False
    for iid, st, rel in have:
        s1, pv = call("GET", f"reviewSubmissionItems/{iid}/relationships/appStoreVersion")
        s2, pt = call("GET", f"reviewSubmissionItems/{iid}/relationships/inAppPurchaseVersion")
        idv = ((pv.get("data") or {}) if isinstance(pv.get("data"), dict) else {}).get("id")
        idt = ((pt.get("data") or {}) if isinstance(pt.get("data"), dict) else {}).get("id")
        print(f"item {iid} appStoreVersion {idv} inAppPurchaseVersion {idt}")
        found_v = found_v or idv == vid or vid in str(rel)
        found_t = found_t or idt == TRIAL_VERSION or TRIAL_VERSION in str(rel)
    if not found_v or not found_t:
        if len(have) == 2 and ADDED.get("v") and ADDED.get("t"):
            print("relationship reads not available; both adds returned 201 and the draft has exactly 2 items")
        else:
            stop("draft is missing the version or the trial IAP; not submitting")
    for n in range(1, 5):
        s, p = call("PATCH", f"reviewSubmissions/{sub}", body={"data": {"type": "reviewSubmissions", "id": sub, "attributes": {"submitted": True}}})
        print(f"submit -> {s} {((p.get('data') or {}).get('attributes') or {}).get('state')}")
        if s < 400: break
        time.sleep(45)
    for n in range(1, 10):
        s, f = call("GET", f"reviewSubmissions/{sub}")
        st = ((f.get("data") or {}).get("attributes") or {}).get("state")
        vs = vstate(vid).get("appStoreState")
        print(f"poll {n}: version 1.7 {vs}, submission {st}")
        if vs in DONE and st in DONE: break
        time.sleep(10)
    return sub

def final_report(vid, sub=None):
    a = vstate(vid)
    print(f"FINAL version 1.7 {vid} state {a.get('appStoreState')} release {a.get('releaseType')}")
    s, b = call("GET", f"appStoreVersions/{vid}/build")
    print("FINAL build", ((b.get("data") or {}).get("attributes") or {}).get("version"))
    loc = en_us(pages(f"appStoreVersions/{vid}/appStoreVersionLocalizations", {"limit": 20}))
    la = loc["attributes"]
    print(f"FINAL whatsNew {la.get('whatsNew')!r} promo {la.get('promotionalText')!r}")
    for r in submissions():
        ra = r["attributes"]
        if ra.get("state") != "COMPLETE":
            print(f"FINAL submission {r['id']} {ra.get('state')} submitted {ra.get('submittedDate')} items {[(i[1], i[2]) for i in items(r['id'])]}")
    s, i = call("GET", f"/v2/inAppPurchases/{TRIAL_IAP}")
    print("FINAL trial IAP state", ((i.get("data") or {}).get("attributes") or {}).get("state"))
    for v in versions():
        if v["id"] == V16: print("FINAL 1.6 state", v["attributes"].get("appStoreState"))

def main():
    for n in ("RAW", "ASC_KEY_ID", "ASC_ISSUER_ID"):
        if not os.environ.get(n): stop(n + " is required")
    print("MODE", MODE)
    check_build(); check_files()
    vid = find_or_create()
    copy_metadata(vid)
    attach_build(vid)
    replace_slot6(vid)
    verify_shots(vid)
    sub = None
    if MODE == "submit":
        sub = submit(vid)
    final_report(vid, sub)

if __name__ == "__main__":
    main()
