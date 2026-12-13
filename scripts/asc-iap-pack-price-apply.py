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
import sys
P1 = "\u0024{p1}"
def post(p, body):
    r = requests.post(A + p, headers={**H, "Content-Type": "application/json"}, json=body, timeout=60)
    try: j = r.json()
    except Exception: j = {"raw": r.text[:300]}
    print(f"POST {p}: {r.status_code}" + ("" if r.status_code < 400 else " " + str(j)[:800]))
    return r.status_code, j
iaps, _ = gall(f"/v1/apps/{aid}/inAppPurchasesV2", {"limit": 200})
byp = {i["attributes"]["productId"]: i for i in iaps}
for pid, i in byp.items(): print(f"IAP {i['id']} {pid} state={i['attributes'].get('state')} type={i['attributes'].get('inAppPurchaseType')}")
def usa_price(iid, label):
    sd = (g(f"/v2/inAppPurchases/{iid}/iapPriceSchedule").get("data") or {}).get("id")
    bt = (g(f"/v1/inAppPurchasePriceSchedules/{sd}/baseTerritory").get("data") or {}).get("id")
    items, inc = gall(f"/v1/inAppPurchasePriceSchedules/{sd}/manualPrices", {"limit": 200, "include": "inAppPurchasePricePoint,territory"})
    pp = {x["id"]: x for x in inc if x["type"] == "inAppPurchasePricePoints"}
    au, _ = gall(f"/v1/inAppPurchasePriceSchedules/{sd}/automaticPrices", {"limit": 200})
    out = []
    for it in items:
        rel = it["relationships"]; ppid = (rel["inAppPurchasePricePoint"]["data"] or {}).get("id")
        terr = (rel.get("territory", {}).get("data") or {}).get("id"); at = it.get("attributes") or {}
        out.append((terr, (pp.get(ppid, {}).get("attributes") or {}).get("customerPrice"), at.get("startDate"), at.get("endDate")))
    print(f"{label} base={bt} manual={out} automaticCount={len(au)}")
    return out
SEAT = byp["com.wrap911.trainer.pack.12mo"]["id"]
for pid in ("com.wrap911.trainer.seat.12mo", "com.wrap911.trainer.pass.7d", "com.wrap911.trainer.pack.12mo"):
    usa_price(byp[pid]["id"], "BEFORE " + pid)
pts, _ = gall(f"/v2/inAppPurchases/{SEAT}/pricePoints", {"filter[territory]": "USA", "limit": 200})
exact = [p for p in pts if abs(float(p["attributes"]["customerPrice"]) - 89.99) < 0.001]
print("SEAT USA points total=%d exact89.99=%d" % (len(pts), len(exact)))
print("NEARBY 85-95: " + str(sorted(float(p["attributes"]["customerPrice"]) for p in pts if 85 <= float(p["attributes"]["customerPrice"]) <= 95)))
if len(exact) != 1:
    print("STOP: exact 89.99 not available"); sys.exit(0)
cur = usa_price(SEAT, "CHECK")
if any(c[0] == "USA" and c[1] == "89.99" and c[2] is None for c in cur):
    print("ALREADY 89.99, no POST")
else:
    body = {"data": {"type": "inAppPurchasePriceSchedules", "relationships": {
                "inAppPurchase": {"data": {"type": "inAppPurchases", "id": SEAT}},
                "baseTerritory": {"data": {"type": "territories", "id": "USA"}},
                "manualPrices": {"data": [{"type": "inAppPurchasePrices", "id": P1}]}}},
            "included": [{"type": "inAppPurchasePrices", "id": P1, "attributes": {"startDate": None},
                "relationships": {"inAppPurchaseV2": {"data": {"type": "inAppPurchases", "id": SEAT}},
                                  "inAppPurchasePricePoint": {"data": {"type": "inAppPurchasePricePoints", "id": exact[0]["id"]}}}}]}
    st, j = post("/v1/inAppPurchasePriceSchedules", body)
time.sleep(5)
for pid in ("com.wrap911.trainer.seat.12mo", "com.wrap911.trainer.pass.7d", "com.wrap911.trainer.pack.12mo"):
    usa_price(byp[pid]["id"], "AFTER " + pid)

for pid in ("com.wrap911.trainer.trial.7d",):
    if pid in byp: usa_price(byp[pid]["id"], "AFTER " + pid)
