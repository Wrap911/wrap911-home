import os, re, time, json
import jwt, requests
b = re.sub(r'-----(BEGIN|END) PRIVATE KEY-----', '', os.environ['RAW']); b = re.sub(r'[^A-Za-z0-9+/=]', '', b)
key = '-----BEGIN PRIVATE KEY-----\n' + '\n'.join(b[i:i+64] for i in range(0, len(b), 64)) + '\n-----END PRIVATE KEY-----\n'
tok = jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": int(time.time()), "exp": int(time.time())+1200, "aud": "appstoreconnect-v1"}, key, algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"]})
H = {"Authorization": "Bearer " + tok}; A = "https://api.appstoreconnect.apple.com"
def g(p, params=None):
    url = p if p.startswith("http") else A + p
    r = requests.get(url, headers=H, params=params, timeout=60)
    try: j = r.json()
    except Exception: j = {"raw": r.text[:300]}
    if r.status_code >= 400: print(f"ERR GET {p}: {r.status_code} {str(j)[:500]}")
    return j
def gall(p, params=None):
    out = []; inc = []; j = g(p, params)
    while True:
        out += j.get("data", []) or []; inc += j.get("included", []) or []
        nxt = (j.get("links") or {}).get("next")
        if not nxt: break
        j = g(nxt)
    return out, inc
aid = g("/v1/apps", {"filter[bundleId]": "com.wrap911.trainer"})["data"][0]["id"]

import base64, hashlib
for v in g(f"/v1/apps/{aid}/appStoreVersions", {"limit": 5}).get("data", []):
    a = v["attributes"]
    print(f"VERSION {a['versionString']} id={v['id']} state={a.get('appStoreState')}")
    for loc in g(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations", {"limit": 20}).get("data", []):
        la = loc["attributes"]
        if la.get("locale") != "en-US": continue
        for k in ("promotionalText", "whatsNew", "keywords"):
            print(f"  {a['versionString']} {k}: {la.get(k)!r}")
        d = la.get("description") or ""
        print(f"  {a['versionString']} description price mentions: " + str([l for l in d.split("\n") if "$" in l]))
        for st in g(f"/v1/appStoreVersionLocalizations/{loc['id']}/appScreenshotSets", {"limit": 20}).get("data", []):
            dt = st["attributes"]["screenshotDisplayType"]
            shots = g(f"/v1/appScreenshotSets/{st['id']}/appScreenshots", {"limit": 20}).get("data", [])
            print(f"  {a['versionString']} SET {dt}: {len(shots)} shots")
            for i, s in enumerate(shots):
                sa = s["attributes"]
                fn = sa.get("fileName") or ""
                print(f"     {i+1} {fn} {sa.get('imageAsset',{}) and (sa['imageAsset'] or {}).get('width')}x{(sa.get('imageAsset') or {}).get('height')}")
                ia = sa.get("imageAsset") or {}
                if ia.get("templateUrl") and ("06" in fn or "pricing" in fn.lower()):
                    url = ia["templateUrl"].replace("{w}", str(ia["width"])).replace("{h}", str(ia["height"])).replace("{f}", "png")
                    try:
                        b = requests.get(url, timeout=60).content
                        print("     B64BEGIN " + v["attributes"]["versionString"] + " " + dt + " " + fn)
                        e = base64.b64encode(b).decode()
                        for j in range(0, len(e), 4000): print("B64 " + e[j:j+4000])
                        print("     B64END")
                    except Exception as ex:
                        print("     download failed", ex)
