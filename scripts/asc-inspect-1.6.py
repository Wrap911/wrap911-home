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
