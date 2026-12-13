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
iaps, _ = gall(f"/v1/apps/{aid}/inAppPurchasesV2", {"limit": 200})
iap = None
for i in iaps:
    a = i["attributes"]
    print(f"IAP {i['id']} productId={a.get('productId')} name={a.get('name')!r} type={a.get('inAppPurchaseType')} state={a.get('state')}")
    if a.get("productId") == "com.wrap911.trainer.pass.7d": iap = i
assert iap, "pass.7d not found"
iid = iap["id"]
def show_schedule(label):
    s = g(f"/v2/inAppPurchases/{iid}/iapPriceSchedule")
    sd = s.get("data") or {}
    print(f"{label} SCHEDULE id={sd.get('id')}")
    bt = (g(f"/v1/inAppPurchasePriceSchedules/{sd.get('id')}/baseTerritory").get("data") or {}).get("id")
    print(f"{label} BASE TERRITORY {bt}")
    for kind in ("manualPrices", "automaticPrices"):
        items, inc = gall(f"/v1/inAppPurchasePriceSchedules/{sd.get('id')}/{kind}", {"limit": 200, "include": "inAppPurchasePricePoint,territory"})
        pp = {x["id"]: x for x in inc if x["type"] == "inAppPurchasePricePoints"}
        print(f"{label} {kind}: count={len(items)}")
        for it in items:
            rel = it["relationships"]
            ppid = (rel["inAppPurchasePricePoint"]["data"] or {}).get("id")
            terr = (rel.get("territory", {}).get("data") or {}).get("id")
            cp = (pp.get(ppid, {}).get("attributes") or {}).get("customerPrice")
            at = it.get("attributes") or {}
            if kind == "manualPrices" or terr == "USA":
                print(f"   {kind} {it['id'][:20]} terr={terr} customerPrice={cp} start={at.get('startDate')} end={at.get('endDate')} manual={at.get('manual')}")
    return sd.get("id")

show_schedule("BEFORE")
pts, inc = gall(f"/v2/inAppPurchases/{iid}/pricePoints", {"filter[territory]": "USA", "limit": 200})
vals = sorted((float(p["attributes"]["customerPrice"]), p["id"]) for p in pts)
print(f"USA PRICE POINTS total={len(vals)}")
print("EXACT 6.50: " + str([v for v in vals if abs(v[0]-6.5) < 0.001]))
print("NEARBY 5.00-8.00: " + str([v[0] for v in vals if 5.0 <= v[0] <= 8.0]))
