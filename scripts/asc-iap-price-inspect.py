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

time.sleep(240)
iaps, _ = gall(f"/v1/apps/{aid}/inAppPurchasesV2", {"limit": 200})
for i in iaps:
    a = i["attributes"]; iid = i["id"]
    sd = (g(f"/v2/inAppPurchases/{iid}/iapPriceSchedule").get("data") or {}).get("id")
    items, inc = gall(f"/v1/inAppPurchasePriceSchedules/{sd}/manualPrices", {"limit": 50, "include": "inAppPurchasePricePoint,territory"})
    pp = {x["id"]: x for x in inc if x["type"] == "inAppPurchasePricePoints"}
    pr = [((it["relationships"].get("territory",{}).get("data") or {}).get("id"), (pp.get((it["relationships"]["inAppPurchasePricePoint"]["data"] or {}).get("id"),{}).get("attributes") or {}).get("customerPrice"), (it.get("attributes") or {}).get("startDate")) for it in items]
    shot = (g(f"/v2/inAppPurchases/{iid}/appStoreReviewScreenshot").get("data") or {}).get("attributes") or {}
    print(f"IAP {a.get('productId')} id={iid} type={a.get('inAppPurchaseType')} state={a.get('state')} manual={pr} reviewShot={(shot.get('assetDeliveryState') or {}).get('state')}")
for bd in g("/v1/builds", {"filter[app]": aid, "sort": "-uploadedDate", "limit": 3}).get("data", []):
    a = bd["attributes"]
    pre = g(f"/v1/builds/{bd['id']}/preReleaseVersion").get("data") or {}
    bbd = g(f"/v1/builds/{bd['id']}/buildBetaDetail").get("data") or {}
    print(f"BUILD {a['version']} id={bd['id']} processing={a.get('processingState')} train={(pre.get('attributes') or {}).get('version')} internal={(bbd.get('attributes') or {}).get('internalBuildState')} external={(bbd.get('attributes') or {}).get('externalBuildState')}")
for v in g(f"/v1/apps/{aid}/appStoreVersions", {"limit": 4}).get("data", []):
    a = v["attributes"]; print(f"VERSION {a['versionString']} state={a.get('appStoreState')}")
