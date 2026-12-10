import json
#!/usr/bin/env python3
"""Read-only: print WRAP 911 versions, build 41 train, app infos, subtitle, description, promo, what's new."""
import os, re, time, json
import jwt, requests
b = re.sub(r'-----(BEGIN|END) PRIVATE KEY-----', '', os.environ['RAW']); b = re.sub(r'[^A-Za-z0-9+/=]', '', b)
key = '-----BEGIN PRIVATE KEY-----\n' + '\n'.join(b[i:i+64] for i in range(0, len(b), 64)) + '\n-----END PRIVATE KEY-----\n'
tok = jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": int(time.time()), "exp": int(time.time())+1200, "aud": "appstoreconnect-v1"}, key, algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"]})
H = {"Authorization": "Bearer " + tok}; A = "https://api.appstoreconnect.apple.com/v1/"
def g(p, params=None):
    r = requests.get(A + p, headers=H, params=params, timeout=60); j = r.json()
    if r.status_code >= 400: print(f"ERR {p}: {r.status_code} {str(j)[:300]}")
    return j
aid = g("apps", {"filter[bundleId]": "com.wrap911.trainer"})["data"][0]["id"]
for v in g(f"apps/{aid}/appStoreVersions", {"limit": 6}).get("data", []):
    a = v["attributes"]
    print(f"VERSION {a['versionString']} id={v['id']} state={a.get('appStoreState')} release={a.get('releaseType')}")
    bd = g(f"appStoreVersions/{v['id']}/build").get("data") or {}
    print(f"  attached build {(bd.get('attributes') or {}).get('version')} {bd.get('id')}")
    for loc in g(f"appStoreVersions/{v['id']}/appStoreVersionLocalizations", {"limit": 20}).get("data", []):
        la = loc["attributes"]
        if la.get("locale") != "en-US":
            print(f"  loc {la.get('locale')} (skipped)"); continue
        print(f"  en-US loc id={loc['id']}")
        print("  promotionalText: " + repr(la.get("promotionalText")))
        print("  whatsNew: " + repr(la.get("whatsNew")))
        print("  keywords: " + repr(la.get("keywords")))
        print("  description:\n" + (la.get("description") or ""))
        print("  --- end description")
for bd in g("builds", {"filter[app]": aid, "sort": "-uploadedDate", "limit": 3}).get("data", []):
    a = bd["attributes"]
    pre = g(f"builds/{bd['id']}/preReleaseVersion").get("data") or {}
    print(f"BUILD {a['version']} id={bd['id']} processing={a.get('processingState')} encryption={a.get('usesNonExemptEncryption')} train={(pre.get('attributes') or {}).get('version')}")
for info in g(f"apps/{aid}/appInfos").get("data", []):
    a = info["attributes"]
    print(f"APPINFO id={info['id']} state={a.get('appStoreState')} state2={a.get('state')}")
    for loc in g(f"appInfos/{info['id']}/appInfoLocalizations", {"limit": 20}).get("data", []):
        la = loc["attributes"]
        print(f"  loc {la.get('locale')} id={loc['id']} name={la.get('name')!r} subtitle={la.get('subtitle')!r}")
for s in g("reviewSubmissions", {"filter[app]": aid, "limit": 10}).get("data", []):
    a = s["attributes"]
    if a.get("state") == "COMPLETE":
        continue
    print(f"OPEN SUBMISSION {s['id']} state={a.get('state')} submitted={a.get('submittedDate')} platform={a.get('platform')}")
    for it in g(f"reviewSubmissions/{s['id']}/items", {"limit": 50, "include": "appStoreVersion"}).get("data", []):
        ia = it.get("attributes") or {}
        rel = ((it.get("relationships") or {}).get("appStoreVersion") or {}).get("data") or {}
        print(f"  item {it['id']} state={ia.get('state')} version={rel.get('id')}")

v16 = [v for v in g(f"apps/{aid}/appStoreVersions", {"limit": 6}).get("data", []) if v["attributes"].get("versionString") == "1.6"]
if v16:
    vid = v16[0]["id"]
    a = dict(v16[0]["attributes"])
    print("V16 ATTRS " + json.dumps(a, ensure_ascii=False)[:1500])
    d = g(f"appStoreVersions/{vid}/appStoreReviewDetail")
    da = ((d.get("data") or {}).get("attributes") or {})
    print("V16 REVIEW DETAIL " + json.dumps({k: (v if k in ("demoAccountRequired",) else ("set" if v else v)) for k, v in da.items()}))
    rd = g(f"appStoreVersions/{vid}/appStoreVersionSubmission")
    print("V16 LEGACY SUBMISSION " + json.dumps(rd.get("data"))[:300])
for info in g(f"apps/{aid}/appInfos").get("data", []):
    ia = info["attributes"]
    print(f"APPINFO ATTRS {info['id']} " + json.dumps({k: v for k, v in ia.items()})[:600])
    ar = g(f"appInfos/{info['id']}/ageRatingDeclaration")
    print("  age rating " + ("present" if ar.get("data") else "missing " + str(ar)[:200]))

for v in g(f"apps/{aid}/appStoreVersions", {"limit": 6}).get("data", []):
    a = v["attributes"]
    print(f"IDFA CHECK {a.get('versionString')} usesIdfa={a.get('usesIdfa')} reviewType={a.get('reviewType')} downloadable={a.get('downloadable')}")

# ---- extra read-only probes (Dec 10, 6:20 PM ET): why does POST reviewSubmissionItems 500? ----
print("=== EXTRA PROBES ===")
def show(label, p, params=None, n=900):
    r = requests.get(A + p, headers=H, params=params, timeout=60)
    try: j = r.json()
    except Exception: j = {"raw": r.text[:200]}
    print(f"PROBE {label} -> {r.status_code} " + json.dumps(j, ensure_ascii=False)[:n])
    return j
app = g(f"apps/{aid}")
print("APP ATTRS " + json.dumps(app.get("data", {}).get("attributes"), ensure_ascii=False)[:900])
for s in g("reviewSubmissions", {"filter[app]": aid, "limit": 3}).get("data", []):
    show("submission " + s["id"][:8], f"reviewSubmissions/{s['id']}", {"include": "items,appStoreVersionForReview,submittedByActor,lastUpdatedByActor"}, 1500)
for v in g(f"apps/{aid}/appStoreVersions", {"limit": 6}).get("data", []):
    a = v["attributes"]
    if a["versionString"] not in ("1.5", "1.6"): continue
    vs = a["versionString"]; vid = v["id"]
    print(f"--- probes for version {vs} {vid}")
    print("ATTRS " + json.dumps(a, ensure_ascii=False)[:700])
    for rel in ("appStoreVersionPhasedRelease", "appStoreVersionSubmission", "routingAppCoverage", "gameCenterAppVersion", "alternativeDistributionPackage", "appClipDefaultExperience", "appStoreReviewDetail"):
        show(f"{vs} {rel}", f"appStoreVersions/{vid}/{rel}", None, 500)
    for loc in g(f"appStoreVersions/{vid}/appStoreVersionLocalizations", {"limit": 50}).get("data", []):
        la = loc["attributes"]
        print(f"LOC {vs} {la.get('locale')} desc={len(la.get('description') or '')} whatsNew={len(la.get('whatsNew') or '')} kw={len(la.get('keywords') or '')} promo={len(la.get('promotionalText') or '')} support={la.get('supportUrl')} marketing={la.get('marketingUrl')}")
        sets = g(f"appStoreVersionLocalizations/{loc['id']}/appScreenshotSets", {"limit": 50}).get("data", [])
        for ss in sets:
            shots = g(f"appScreenshotSets/{ss['id']}/appScreenshots", {"limit": 50}).get("data", [])
            print(f"   shotset {ss['attributes'].get('screenshotDisplayType')} count={len(shots)} states={sorted(set((x['attributes'].get('assetDeliveryState') or {}).get('state','?') for x in shots))}")
for info in g(f"apps/{aid}/appInfos").get("data", []):
    print(f"--- probes for appInfo {info['id']}")
    for rel in ("primaryCategory", "secondaryCategory", "ageRatingDeclaration"):
        show(f"appInfo {rel}", f"appInfos/{info['id']}/{rel}", None, 600)
    for loc in g(f"appInfos/{info['id']}/appInfoLocalizations", {"limit": 50}).get("data", []):
        print("APPINFO LOC " + json.dumps(loc["attributes"], ensure_ascii=False)[:500])
show("availability", f"apps/{aid}/appAvailabilityV2", None, 300)
show("price schedule", f"apps/{aid}/appPriceSchedule", None, 300)
show("iaps", f"apps/{aid}/inAppPurchasesV2", {"limit": 20}, 1500)
print("=== END EXTRA PROBES ===")

# ---- round 3 read-only probes: IAP / subscription states, item ids, drafts ----
print("=== ROUND3 ===")
for p in ("inAppPurchasesV2", "subscriptionGroups"):
    j = g(f"apps/{aid}/{p}", {"limit": 50})
    for x in j.get("data", []):
        a = x["attributes"]
        print(f"R3 {p} {x['id']} " + json.dumps({k: a.get(k) for k in ("name", "productId", "referenceName", "state", "inAppPurchaseType")}))
        if p == "subscriptionGroups":
            for sub in g(f"subscriptionGroups/{x['id']}/subscriptions", {"limit": 50}).get("data", []):
                print("R3   subscription " + json.dumps({k: sub["attributes"].get(k) for k in ("name", "productId", "state")}))
for s in g("reviewSubmissions", {"filter[app]": aid, "limit": 20}).get("data", []):
    a = s["attributes"]
    items = g(f"reviewSubmissions/{s['id']}/items", {"limit": 50}).get("data", [])
    print(f"R3 submission {s['id']} state={a.get('state')} submitted={a.get('submittedDate')} items={[ (i['id'], (i.get('attributes') or {}).get('state')) for i in items]}")
print("=== END ROUND3 ===")
# confirm after submit 1796944829
