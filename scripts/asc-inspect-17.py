#!/usr/bin/env python3
"""Read-only inspection for 1.7: versions, builds on train 1.7, IAPs, review submissions, 1.6 screenshots and metadata."""
import os, re, time, json, base64, hashlib
import jwt, requests
APP = "6816763473"
B = "https://api.appstoreconnect.apple.com"
raw = re.sub(r'-----(BEGIN|END) PRIVATE KEY-----', '', os.environ['RAW']); raw = re.sub(r'[^A-Za-z0-9+/=]', '', raw)
key = '-----BEGIN PRIVATE KEY-----\n' + '\n'.join(raw[i:i+64] for i in range(0, len(raw), 64)) + '\n-----END PRIVATE KEY-----\n'
def H():
    t = jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": int(time.time()), "exp": int(time.time())+1200, "aud": "appstoreconnect-v1"}, key, algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"]})
    return {"Authorization": "Bearer " + (t.decode() if isinstance(t, bytes) else t)}
def g(p, params=None):
    for n in range(4):
        try:
            r = requests.get(p if p.startswith("http") else B + p, headers=H(), params=params, timeout=90)
            break
        except requests.RequestException as e:
            print("retry", p, e.__class__.__name__); time.sleep(5)
    else:
        return 0, {}
    try: j = r.json()
    except ValueError: j = {}
    if r.status_code >= 400: print("ERR", r.status_code, p, str(j)[:400])
    return r.status_code, j
os.makedirs("out", exist_ok=True)
s, j = g(f"/v1/apps/{APP}/appStoreVersions", {"limit": 20, "filter[platform]": "IOS"})
v16 = None
for v in j.get("data", []):
    a = v["attributes"]
    print(f"VERSION {a['versionString']} {v['id']} state {a.get('appStoreState')} release {a.get('releaseType')}")
    if a["versionString"] == "1.6": v16 = v["id"]
    st, b = g(f"/v1/appStoreVersions/{v['id']}/build")
    bd = b.get("data") or {}
    print(f"   build {(bd.get('attributes') or {}).get('version')} {bd.get('id')}")
s, j = g("/v1/builds", {"filter[app]": APP, "limit": 20, "sort": "-uploadedDate", "fields[builds]": "version,processingState,uploadedDate,usesNonExemptEncryption,expired"})
for b in j.get("data", []):
    a = b["attributes"]
    st, t = g(f"/v1/builds/{b['id']}/preReleaseVersion")
    train = ((t.get("data") or {}).get("attributes") or {}).get("version")
    print(f"BUILD {a['version']} train {train} {b['id']} {a['processingState']} enc {a.get('usesNonExemptEncryption')} expired {a.get('expired')} uploaded {a.get('uploadedDate')}")
    if train == "1.7":
        st, bg = g(f"/v1/builds/{b['id']}/betaGroups")
        print("   beta groups:", [(x["id"], (x.get("attributes") or {}).get("name"), (x.get("attributes") or {}).get("isInternalGroup")) for x in bg.get("data", [])])
s, j = g(f"/v1/apps/{APP}/inAppPurchasesV2", {"limit": 50})
for i in j.get("data", []):
    a = i["attributes"]
    print(f"IAP {i['id']} {a.get('productId')} type {a.get('inAppPurchaseType')} state {a.get('state')}")
    st, vs = g(f"/v2/inAppPurchases/{i['id']}/versions", {"limit": 10})
    for v in vs.get("data", []):
        print(f"   iap version {v['id']} state {(v.get('attributes') or {}).get('state')}")
s, j = g("/v1/reviewSubmissions", {"filter[app]": APP, "limit": 20})
for r in j.get("data", []):
    a = r["attributes"]
    print(f"SUBMISSION {r['id']} state {a.get('state')} submitted {a.get('submittedDate')} platform {a.get('platform')}")
    if a.get("state") in ("READY_FOR_REVIEW", "UNRESOLVED_ISSUES", "WAITING_FOR_REVIEW", "IN_REVIEW"):
        st, it = g(f"/v1/reviewSubmissions/{r['id']}/items", {"limit": 50})
        for x in it.get("data", []):
            rel = {k: (v.get("data") or {}).get("id") for k, v in (x.get("relationships") or {}).items() if isinstance(v, dict) and v.get("data")}
            print(f"   item {x['id']} state {(x.get('attributes') or {}).get('state')} rel {rel}")
for info in g(f"/v1/apps/{APP}/appInfos")[1].get("data", []):
    a = info["attributes"]
    for l in g(f"/v1/appInfos/{info['id']}/appInfoLocalizations", {"limit": 20})[1].get("data", []):
        la = l["attributes"]
        if la.get("locale") == "en-US":
            print(f"APPINFO {info['id']} state {a.get('appStoreState') or a.get('state')} name {la.get('name')!r} subtitle {la.get('subtitle')!r} privacy {la.get('privacyPolicyUrl')}")
if v16:
    for l in g(f"/v1/appStoreVersions/{v16}/appStoreVersionLocalizations", {"limit": 20})[1].get("data", []):
        la = l["attributes"]
        print(f"1.6 LOC {la.get('locale')}: promo {la.get('promotionalText')!r} whatsNew {la.get('whatsNew')!r} keywords {la.get('keywords')!r} support {la.get('supportUrl')} marketing {la.get('marketingUrl')}")
        print("1.6 description:\n" + str(la.get("description")))
    st, d = g(f"/v1/appStoreVersions/{v16}/appStoreReviewDetail")
    da = (d.get("data") or {}).get("attributes") or {}
    print("1.6 review detail:", {k: da.get(k) for k in ("contactFirstName", "contactLastName", "contactEmail", "demoAccountRequired")})
    print("1.6 review notes:\n" + str(da.get("notes")))
    for l in g(f"/v1/appStoreVersions/{v16}/appStoreVersionLocalizations", {"limit": 20})[1].get("data", []):
        for ss in g(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets", {"limit": 20})[1].get("data", []):
            dt = ss["attributes"]["screenshotDisplayType"]
            shots = g(f"/v1/appScreenshotSets/{ss['id']}/appScreenshots", {"limit": 20})[1].get("data", [])
            for n, sh in enumerate(shots, 1):
                sa = sh["attributes"]; ia = sa.get("imageAsset") or {}
                md5 = ""
                if ia.get("templateUrl"):
                    url = ia["templateUrl"].replace("{w}", str(ia["width"])).replace("{h}", str(ia["height"])).replace("{f}", "png")
                    try:
                        data = requests.get(url, timeout=90).content
                        md5 = hashlib.md5(data).hexdigest()
                        open(f"out/1.6_{dt}_{n:02d}_{sa.get('fileName')}", "wb").write(data)
                    except requests.RequestException as e:
                        md5 = "download failed"
                print(f"1.6 SHOT {l['attributes']['locale']} {dt} {n} {sa.get('fileName')} {ia.get('width')}x{ia.get('height')} md5 {md5}")
print("done")
