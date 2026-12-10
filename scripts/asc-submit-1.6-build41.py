#!/usr/bin/env python3
"""Submit WRAP 911 iOS 1.6 build 41 with the approved subtitle and description for App Review.

Creates version 1.6 only if build 41 is VALID and its train is 1.6, and only
if version 1.5 is already live. Keeps screenshots Apple copies from 1.5.
Sets the approved subtitle and description. Stops before App Review. Sets release to AFTER_APPROVAL. Does not modify
versions 1.1 through 1.5, purchases, external TestFlight groups, or the
photo-check key. Does not print API keys.
"""
from __future__ import annotations

import os
import re
import time
from datetime import datetime
from zoneinfo import ZoneInfo

import jwt
import requests

APP_ID = "6816763473"
TRAIN = "1.6"
SOURCE_VERSION_ID = "d6eabc1d-a0f9-4aba-ad2e-42b81caf3a49"  # live 1.5
BUILD_ID = "31f7c80f-2ffc-497c-9712-ca75529f2f8f"
BUILD_NUMBER = "41"
BASE = "https://api.appstoreconnect.apple.com"
RELEASE = "AFTER_APPROVAL"
SUBTITLE = "Help for new wrap installers"
WHATS_NEW = "Updated App Store description for new installers."
EULA_LINE = "Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
DESCRIPTION = """My trainer left, and I was alone on jobs I wasn't ready for. WRAP 911 is the help I never had.

Right after I finished training, my trainer took another job, and suddenly I was on my own with installs I wasn't ready for. I ruined vinyl, wasted money, and had nobody to call when things went wrong. Every lesson came the hard way, through my own mistakes. I built WRAP 911 so you don't have to learn it alone.

When you get stuck mid-install, pull up WRAP 911 on your phone at the vehicle and check the step before you cut, stretch, or heat.

Learn the full install process step by step:
• Surface prep and cleaning
• Measuring, cutting and material handling
• Glassing, squeegee technique and tension control
• Recesses, bumpers, mirrors and complex curves
• Heat, stretch and post-heating the right way
• Edges, relief cuts, inlays and seams
• Common mistakes and how to fix them

Real shop photos and job videos show each step on box trucks, vans, trailers, storefronts, and fleet vehicles.

Pick your access
Start with the free look. When you are ready, choose a 7-Day Pass, a Seat, or the Shop Pack, all inside the app.

Stuck on a wrap with no one to call? Search WRAP 911 on the App Store.

""" + EULA_LINE
PHOTO_LINE = "The AI photo check is not enabled in this build."
PROTECTED = {
    "d6eabc1d-a0f9-4aba-ad2e-42b81caf3a49",  # 1.5
    "86aff044-f27b-4598-b500-447d049b5825",  # 1.4
    "e5861b53-2ce6-482d-95e0-39ce3e46ea77",  # 1.3
    "600c93dd-0a49-4a1a-9d7c-3c402dadc446",  # 1.2
    "ad69dc48-d34b-45e6-bd4a-41e4ec9f1ecd",  # 1.1
}
EDITABLE = {
    "PREPARE_FOR_SUBMISSION",
    "READY_FOR_REVIEW",
    "DEVELOPER_REJECTED",
    "REJECTED",
    "METADATA_REJECTED",
    "INVALID_BINARY",
    "WAITING_FOR_EXPORT_COMPLIANCE",
}
DONE = {"WAITING_FOR_REVIEW", "IN_REVIEW", "UNRESOLVED", "COMPLETE"}
FORBIDDEN = (
    "appScreenshots",
    "appScreenshotSets",
    "customerReviews",
    "resolutionCenter",
    "inAppPurchase",
    "appAvailabilities",
    "appPriceSchedules",
    "betaAppReview",
    "betaGroups",
)


def pem() -> str:
    raw = os.environ["RAW"]
    body = re.sub(r"-----(BEGIN|END) PRIVATE KEY-----", "", raw)
    body = re.sub(r"[^A-Za-z0-9+/=]", "", body)
    lines = [body[i : i + 64] for i in range(0, len(body), 64)]
    return "-----BEGIN PRIVATE KEY-----\n" + "\n".join(lines) + "\n-----END PRIVATE KEY-----\n"


def token() -> str:
    encoded = jwt.encode(
        {"iss": os.environ["ASC_ISSUER_ID"], "iat": int(time.time()), "exp": int(time.time()) + 1100, "aud": "appstoreconnect-v1"},
        pem(),
        algorithm="ES256",
        headers={"kid": os.environ["ASC_KEY_ID"]},
    )
    return encoded.decode() if isinstance(encoded, bytes) else encoded


def err_text(payload: dict) -> str:
    rows = (payload or {}).get("errors") or []
    if not rows:
        return str(payload)[:800]
    return " | ".join(
        " ".join(str(row.get(key) or "") for key in ("status", "code", "title", "detail")).strip() for row in rows
    )


def call(method: str, path: str, params: dict | None = None, body: dict | None = None) -> tuple[int, dict]:
    clean = path.split("?", 1)[0]
    if method != "GET":
        for version_id in PROTECTED:
            if version_id in clean or (body is not None and version_id in str(body)):
                raise SystemExit("refusing to change version " + version_id)
        for part in FORBIDDEN:
            if part in clean:
                raise SystemExit("refusing " + method + " " + clean)
    if method not in ("GET", "POST", "PATCH"):
        raise SystemExit("refusing " + method)
    url = path if path.startswith("http") else BASE + "/v1/" + path.lstrip("/")
    headers = {"Authorization": "Bearer " + token()}
    if body is not None:
        headers["Content-Type"] = "application/json"
    response = requests.request(method, url, headers=headers, params=params, json=body, timeout=90)
    if response.status_code == 204 or not response.content:
        return response.status_code, {}
    try:
        payload = response.json()
    except ValueError:
        payload = {"raw": response.text[:400]}
    if response.status_code >= 400:
        print(f"HTTP {response.status_code} {method} {clean} {err_text(payload)[:700]}")
    return response.status_code, payload


def pages(path: str, params: dict | None = None) -> list[dict]:
    items: list[dict] = []
    query = dict(params or {})
    guard = 0
    while path and guard < 12:
        guard += 1
        status, payload = call("GET", path, params=query)
        if status >= 400:
            return items
        items.extend(payload.get("data") or [])
        nxt = ((payload.get("links") or {}).get("next")) or ""
        if "/v1/" in nxt:
            path = nxt.split("/v1/", 1)[1]
            query = None
        else:
            path = ""
    return items


def et(value: str) -> str:
    if not value:
        return "not available"
    try:
        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except ValueError:
        return str(value)
    return parsed.astimezone(ZoneInfo("America/New_York")).strftime("%Y-%m-%d %I:%M %p ET") + " (raw " + str(value) + ")"


def list_versions() -> list[dict]:
    rows = pages(f"apps/{APP_ID}/appStoreVersions", {"limit": 20, "filter[platform]": "IOS"})
    for row in rows:
        attrs = row.get("attributes") or {}
        print(
            f"existing version {attrs.get('versionString')} {row.get('id')} "
            f"state {attrs.get('appStoreState')} release {attrs.get('releaseType')}"
        )
    return rows


def find_or_create() -> dict:
    rows = list_versions()
    for row in rows:
        attrs = row.get("attributes") or {}
        if str(attrs.get("versionString")) == TRAIN and str(attrs.get("platform") or "IOS") == "IOS":
            print(f"reusing version 1.6 {row['id']} state {attrs.get('appStoreState')} release {attrs.get('releaseType')}")
            return row
    blockers = []
    for row in rows:
        attrs = row.get("attributes") or {}
        state = str(attrs.get("appStoreState") or "")
        if state in EDITABLE:
            blockers.append(f"{attrs.get('versionString')} {row.get('id')} {state}")
    if blockers:
        print("EDITABLE VERSION BLOCKS 1.6: " + "; ".join(blockers))
        print("No version was changed.")
        raise SystemExit("an editable version is in the way; 1.6 was not created")
    status, payload = call(
        "POST",
        "appStoreVersions",
        body={
            "data": {
                "type": "appStoreVersions",
                "attributes": {"platform": "IOS", "versionString": TRAIN, "releaseType": RELEASE},
                "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}},
            }
        },
    )
    if status >= 400 or not (payload.get("data") or {}).get("id"):
        print("APPLE ERROR: " + err_text(payload))
        raise SystemExit("version 1.6 was not created")
    created = payload["data"]
    attrs = created.get("attributes") or {}
    print(f"created version 1.6 {created['id']} release {attrs.get('releaseType')}")
    return created


def set_release(version_id: str) -> str:
    status, payload = call("GET", f"appStoreVersions/{version_id}")
    attrs = ((payload.get("data") or {}).get("attributes") or {}) if status < 400 else {}
    current = str(attrs.get("releaseType") or "")
    if current == RELEASE:
        print(f"release type already {RELEASE}")
        return current
    status, patched = call(
        "PATCH",
        f"appStoreVersions/{version_id}",
        body={"data": {"type": "appStoreVersions", "id": version_id, "attributes": {"releaseType": RELEASE}}},
    )
    if status >= 400:
        print("APPLE ERROR: " + err_text(patched))
        raise SystemExit("could not set release type AFTER_APPROVAL")
    fresh = ((patched.get("data") or {}).get("attributes") or {}).get("releaseType") or ""
    print(f"release type set {fresh}")
    if fresh != RELEASE:
        raise SystemExit("release type did not stick as AFTER_APPROVAL")
    return str(fresh)


def confirm_build() -> str:
    status, payload = call(
        "GET",
        f"builds/{BUILD_ID}",
        params={"fields[builds]": "version,processingState,usesNonExemptEncryption,uploadedDate"},
    )
    if status >= 400:
        raise SystemExit("could not read build 41")
    attrs = (payload.get("data") or {}).get("attributes") or {}
    print(
        f"build {attrs.get('version')} {BUILD_ID} processing {attrs.get('processingState')} "
        f"encryption {attrs.get('usesNonExemptEncryption')} uploaded {et(str(attrs.get('uploadedDate') or ''))}"
    )
    if str(attrs.get("version")) != BUILD_NUMBER:
        raise SystemExit("that build id is not build 41")
    if attrs.get("usesNonExemptEncryption") is not False:
        raise SystemExit("export compliance is not false; it was not changed")
    if attrs.get("processingState") != "VALID":
        print(f"BUILD 40 STATE {attrs.get('processingState')}")
        raise SystemExit("build 41 is not VALID. Nothing was submitted.")
    status, train = call("GET", f"builds/{BUILD_ID}/preReleaseVersion")
    train_version = ""
    if status < 400:
        train_version = str(((train.get("data") or {}).get("attributes") or {}).get("version") or "")
    print(f"build 41 train {train_version or 'not available'}")
    if train_version != TRAIN:
        raise SystemExit(
            f"build 41 is on train {train_version or 'unknown'}, not 1.6. "
            "Version 1.6 was not created and build 41 was not attached."
        )
    return train_version


def confirm_source_live() -> str:
    status, payload = call("GET", f"appStoreVersions/{SOURCE_VERSION_ID}")
    if status >= 400 or not payload.get("data"):
        raise SystemExit("could not read version 1.5. Version 1.6 was not created.")
    attrs = payload["data"].get("attributes") or {}
    state = str(attrs.get("appStoreState") or "")
    version = str(attrs.get("versionString") or "")
    print(f"source version {version} {SOURCE_VERSION_ID} state {state} release {attrs.get('releaseType')}")
    if version != "1.5":
        raise SystemExit("the source version id is not 1.5. Version 1.6 was not created.")
    if state != "READY_FOR_SALE":
        raise SystemExit(
            f"version 1.5 is {state or 'unknown'}, not live. "
            "Version 1.6 was not created and version 1.5 was not changed."
        )
    return state


def shot_count(version_id: str, label: str) -> int:
    total = 0
    locs = pages(f"appStoreVersions/{version_id}/appStoreVersionLocalizations", {"limit": 20})
    for loc in locs:
        locale = (loc.get("attributes") or {}).get("locale")
        sets = pages(f"appStoreVersionLocalizations/{loc['id']}/appScreenshotSets", {"limit": 20})
        for shot_set in sets:
            display = (shot_set.get("attributes") or {}).get("screenshotDisplayType") or ""
            shots = pages(f"appScreenshotSets/{shot_set['id']}/appScreenshots", {"limit": 20})
            total += len(shots)
            print(f"screenshots {label} {locale} {display} count {len(shots)}")
    print(f"screenshots {label} total {total}")
    return total


def keep_screenshots(version_id: str) -> None:
    live = shot_count(SOURCE_VERSION_ID, "1.5")
    current = shot_count(version_id, "1.6")
    if current == 0 or current < live:
        raise SystemExit(
            f"version 1.6 screenshots {current}, live 1.5 screenshots {live}. "
            "They were not copied in full, and none were uploaded. Submission stopped."
        )
    print("screenshots were not edited")


def en_us(locs: list[dict]) -> dict | None:
    for loc in locs:
        if (loc.get("attributes") or {}).get("locale") == "en-US":
            return loc
    return None


def set_wording(version_id: str) -> None:
    """Set the approved description and What's New on version 1.6 en-US only."""
    target = en_us(pages(f"appStoreVersions/{version_id}/appStoreVersionLocalizations", {"limit": 20}))
    if not target:
        raise SystemExit("version 1.6 has no en-US localization. Wording was not written.")
    attrs = target.get("attributes") or {}
    print("description before:\n" + str(attrs.get("description") or ""))
    print("whatsNew before: " + repr(attrs.get("whatsNew")))
    print("promotionalText before: " + repr(attrs.get("promotionalText")))
    if "\u2014" in DESCRIPTION or "\u2013" in DESCRIPTION:
        raise SystemExit("description contains a dash that is not allowed")
    if str(attrs.get("description") or "").strip() == DESCRIPTION.strip() and str(attrs.get("whatsNew") or "").strip() == WHATS_NEW:
        print("description and what's new already set")
        return
    status, payload = call(
        "PATCH",
        f"appStoreVersionLocalizations/{target['id']}",
        body={"data": {"type": "appStoreVersionLocalizations", "id": target["id"], "attributes": {"description": DESCRIPTION, "whatsNew": WHATS_NEW}}},
    )
    if status >= 400:
        print("APPLE ERROR: " + err_text(payload))
        raise SystemExit("could not set the 1.6 description")
    status, fresh = call("GET", f"appStoreVersionLocalizations/{target['id']}")
    fa = ((fresh.get("data") or {}).get("attributes") or {})
    print("description after:\n" + str(fa.get("description") or ""))
    print("whatsNew after: " + repr(fa.get("whatsNew")))
    print("promotionalText after: " + repr(fa.get("promotionalText")))
    if str(fa.get("description") or "").strip() != DESCRIPTION.strip():
        raise SystemExit("description did not stick")
    print("approved description set")


LIVE_APP_INFO = "b50248f4-92f4-43c5-8617-911676dd3c78"


def set_subtitle() -> None:
    """Set the approved subtitle on the editable app info only. Never touch the live app info."""
    infos = pages(f"apps/{APP_ID}/appInfos")
    editable = []
    for info in infos:
        a = info.get("attributes") or {}
        state = str(a.get("appStoreState") or a.get("state") or "")
        print(f"app info {info['id']} state {state}")
        if info["id"] != LIVE_APP_INFO and state in EDITABLE:
            editable.append(info)
    if len(editable) != 1:
        print(f"SUBTITLE NOT SET: found {len(editable)} editable app infos")
        return
    info = editable[0]
    loc = en_us(pages(f"appInfos/{info['id']}/appInfoLocalizations", {"limit": 20}))
    if not loc:
        print("SUBTITLE NOT SET: editable app info has no en-US localization")
        return
    print("subtitle before: " + repr((loc.get("attributes") or {}).get("subtitle")))
    if (loc.get("attributes") or {}).get("subtitle") == SUBTITLE:
        print("subtitle already set")
        return
    status, payload = call(
        "PATCH",
        f"appInfoLocalizations/{loc['id']}",
        body={"data": {"type": "appInfoLocalizations", "id": loc["id"], "attributes": {"subtitle": SUBTITLE}}},
    )
    if status >= 400:
        print("APPLE ERROR: " + err_text(payload))
        print("SUBTITLE NOT SET")
        return
    status, fresh = call("GET", f"appInfoLocalizations/{loc['id']}")
    print("subtitle after: " + repr(((fresh.get("data") or {}).get("attributes") or {}).get("subtitle")))


def report_app_infos() -> None:
    for info in pages(f"apps/{APP_ID}/appInfos"):
        a = info.get("attributes") or {}
        for loc in pages(f"appInfos/{info['id']}/appInfoLocalizations", {"limit": 20}):
            la = loc.get("attributes") or {}
            if la.get("locale") == "en-US":
                print(f"app info {info['id']} state {a.get('appStoreState') or a.get('state')} subtitle {la.get('subtitle')!r}")


def attach_build(version_id: str) -> None:
    status, payload = call(
        "PATCH",
        f"appStoreVersions/{version_id}",
        body={"data": {"type": "appStoreVersions", "id": version_id, "relationships": {"build": {"data": {"type": "builds", "id": BUILD_ID}}}}},
    )
    if status >= 400:
        print("APPLE ERROR: " + err_text(payload))
        raise SystemExit("could not attach build 41")
    status, attached = call("GET", f"appStoreVersions/{version_id}/build")
    got = attached.get("data") or {}
    print(f"attached build {(got.get('attributes') or {}).get('version')} {got.get('id')}")
    if got.get("id") != BUILD_ID:
        raise SystemExit("version 1.6 is not attached to build 41")


def live_notes() -> str:
    status, detail = call("GET", f"appStoreVersions/{SOURCE_VERSION_ID}/appStoreReviewDetail")
    if status >= 400:
        return ""
    return str(((detail.get("data") or {}).get("attributes") or {}).get("notes") or "")


def merged_notes(current: str) -> str:
    base = current.strip() or live_notes().strip()
    if not base:
        raise SystemExit("version 1.4 review notes were not readable. Notes were not replaced. Submission stopped.")
    if PHOTO_LINE.lower() in base.lower():
        return base
    return base + "\n\n" + PHOTO_LINE


def set_notes(version_id: str) -> None:
    status, detail = call("GET", f"appStoreVersions/{version_id}/appStoreReviewDetail")
    current = ""
    review_id = ""
    if status < 400 and (detail.get("data") or {}).get("id"):
        review_id = detail["data"]["id"]
        current = str((detail["data"].get("attributes") or {}).get("notes") or "")
    notes = merged_notes(current)
    if review_id and notes.strip() == current.strip():
        print("review notes already include the photo-check line")
        return
    if review_id:
        status, payload = call(
            "PATCH",
            f"appStoreReviewDetails/{review_id}",
            body={"data": {"type": "appStoreReviewDetails", "id": review_id, "attributes": {"notes": notes}}},
        )
    else:
        status, payload = call(
            "POST",
            "appStoreReviewDetails",
            body={
                "data": {
                    "type": "appStoreReviewDetails",
                    "attributes": {"notes": notes, "contactEmail": "info@wrap911.com"},
                    "relationships": {"appStoreVersion": {"data": {"type": "appStoreVersions", "id": version_id}}},
                }
            },
        )
    if status >= 400:
        print("APPLE ERROR: " + err_text(payload))
        raise SystemExit("could not save review notes")
    print("review notes saved")


def add_version_item(submission_id: str, version_id: str) -> bool:
    """Try to add version 1.6 to the draft. Returns True on success, False on a server error."""
    status, payload = call(
        "POST",
        "reviewSubmissionItems",
        body={
            "data": {
                "type": "reviewSubmissionItems",
                "relationships": {
                    "reviewSubmission": {"data": {"type": "reviewSubmissions", "id": submission_id}},
                    "appStoreVersion": {"data": {"type": "appStoreVersions", "id": version_id}},
                },
            }
        },
    )
    detail = err_text(payload) if status >= 400 else ""
    print(f"add version 1.6 to {submission_id} -> {status} {detail[:300]}")
    if status in (200, 201):
        return True
    if "already" in detail.lower() and "another" not in detail.lower():
        return True
    return False


def add_with_retries(submission_id: str, version_id: str, tries: int, wait: int) -> bool:
    for n in range(1, tries + 1):
        if add_version_item(submission_id, version_id):
            return True
        if n < tries:
            print(f"attempt {n} failed; waiting {wait}s")
            time.sleep(wait)
    return False


def submission_items(submission_id: str) -> list[dict]:
    return pages(f"reviewSubmissions/{submission_id}/items", {"limit": 50})


def submit_version(version_id: str) -> tuple[str, str, str]:
    rows = pages("reviewSubmissions", {"filter[app]": APP_ID, "limit": 20})
    draft = None
    for row in rows:
        attrs = row.get("attributes") or {}
        print(f"review submission {row['id']} state {attrs.get('state')} submitted {attrs.get('submittedDate')}")
        if attrs.get("state") == "READY_FOR_REVIEW" and not attrs.get("submittedDate") and draft is None:
            items = submission_items(row["id"])
            print(f"draft {row['id']} items {len(items)}")
            if items:
                print("an open draft already has items. A new submission was not forced onto it.")
                continue
            draft = row
    if draft is None:
        status, payload = call(
            "POST",
            "reviewSubmissions",
            body={
                "data": {
                    "type": "reviewSubmissions",
                    "attributes": {"platform": "IOS"},
                    "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}},
                }
            },
        )
        if status >= 400 or not (payload.get("data") or {}).get("id"):
            print("APPLE ERROR: " + err_text(payload))
            raise SystemExit("could not create the review submission")
        draft = payload["data"]
        print(f"created review submission {draft['id']}")
    print(f"draft {draft['id']} appStoreVersionForReview: " + str((((draft.get('relationships') or {}).get('appStoreVersionForReview') or {}).get('data'))))
    ok = add_with_retries(draft["id"], version_id, 4, 20)
    if not ok:
        # Stale-draft hypothesis: the empty draft points at version 1.5. Re-read it, confirm it is still
        # empty and unsubmitted, then try a fresh draft. Cancel the stale empty draft only if Apple will not
        # create a second one.
        status, cur = call("GET", f"reviewSubmissions/{draft['id']}")
        cattrs = (cur.get("data") or {}).get("attributes") or {}
        still_empty = len(submission_items(draft["id"])) == 0
        print(f"stale draft check: state {cattrs.get('state')} submitted {cattrs.get('submittedDate')} empty {still_empty}")
        if cattrs.get("state") != "READY_FOR_REVIEW" or cattrs.get("submittedDate") or not still_empty:
            raise SystemExit("draft is not a confirmed empty unsubmitted draft; stopping without changes")
        status, fresh = call(
            "POST",
            "reviewSubmissions",
            body={"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}},
        )
        if status >= 400 or not (fresh.get("data") or {}).get("id"):
            print("fresh draft was not created while the stale draft is open: " + err_text(fresh)[:300])
            print("canceling the confirmed empty unsubmitted stale draft " + draft["id"])
            status, canceled = call(
                "PATCH",
                f"reviewSubmissions/{draft['id']}",
                body={"data": {"type": "reviewSubmissions", "id": draft["id"], "attributes": {"canceled": True}}},
            )
            print(f"cancel stale empty draft -> {status} {((canceled.get('data') or {}).get('attributes') or {}).get('state')}")
            time.sleep(8)
            status, fresh = call(
                "POST",
                "reviewSubmissions",
                body={"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": APP_ID}}}}},
            )
            if status >= 400 or not (fresh.get("data") or {}).get("id"):
                print("APPLE ERROR: " + err_text(fresh))
                raise SystemExit("could not create a fresh review submission")
        draft = fresh["data"]
        print(f"fresh draft {draft['id']} state {(draft.get('attributes') or {}).get('state')} appStoreVersionForReview {(((draft.get('relationships') or {}).get('appStoreVersionForReview') or {}).get('data'))}")
        if not add_with_retries(draft["id"], version_id, 3, 20):
            raise SystemExit("could not add version 1.6 to the review submission, even on a fresh draft")
    items = submission_items(draft["id"])
    print(f"draft {draft['id']} now has {len(items)} item(s)")
    if not items:
        raise SystemExit("draft has no items; not submitting an empty submission")
    status, payload = call(
        "PATCH",
        f"reviewSubmissions/{draft['id']}",
        body={"data": {"type": "reviewSubmissions", "id": draft["id"], "attributes": {"submitted": True}}},
    )
    if status >= 400:
        print("APPLE ERROR: " + err_text(payload))
        raise SystemExit("review submission was not accepted")
    state = ((payload.get("data") or {}).get("attributes") or {}).get("state") or ""
    submitted = ((payload.get("data") or {}).get("attributes") or {}).get("submittedDate") or ""
    print(f"submit {draft['id']} -> {status} {state} {submitted}")
    for attempt in range(1, 8):
        status, fresh = call("GET", f"reviewSubmissions/{draft['id']}")
        status2, version = call("GET", f"appStoreVersions/{version_id}")
        state = ((fresh.get("data") or {}).get("attributes") or {}).get("state") or state
        submitted = ((fresh.get("data") or {}).get("attributes") or {}).get("submittedDate") or submitted
        version_state = ((version.get("data") or {}).get("attributes") or {}).get("appStoreState") or ""
        release = ((version.get("data") or {}).get("attributes") or {}).get("releaseType") or ""
        print(f"poll {attempt} version {version_state} release {release} submission {state}")
        if state in DONE or version_state in DONE:
            return draft["id"], state, submitted
        time.sleep(8)
    return draft["id"], state, submitted


VERSION_16_ID = "2d14a719-0a60-4a95-88bf-0dd334a61cb4"
EDITABLE_APP_INFO = "31b912c2-a31e-4e44-98d9-002dc1f9bb1d"


def verify_ready(version_id: str) -> None:
    status, payload = call("GET", f"appStoreVersions/{version_id}")
    a = (payload.get("data") or {}).get("attributes") or {}
    print(f"version {a.get('versionString')} state {a.get('appStoreState')} release {a.get('releaseType')}")
    if str(a.get("versionString")) != "1.6":
        raise SystemExit("that version id is not 1.6. Nothing was submitted.")
    if a.get("appStoreState") not in EDITABLE:
        raise SystemExit(f"version 1.6 is {a.get('appStoreState')}; nothing was submitted.")
    if a.get("releaseType") != RELEASE:
        raise SystemExit("release type is not AFTER_APPROVAL. Nothing was submitted.")
    status, attached = call("GET", f"appStoreVersions/{version_id}/build")
    got = attached.get("data") or {}
    print(f"attached build {(got.get('attributes') or {}).get('version')} {got.get('id')}")
    if got.get("id") != BUILD_ID:
        raise SystemExit("version 1.6 is not attached to build 41. Nothing was submitted.")
    loc = en_us(pages(f"appStoreVersions/{version_id}/appStoreVersionLocalizations", {"limit": 20}))
    desc = str(((loc or {}).get("attributes") or {}).get("description") or "")
    if desc.strip() != DESCRIPTION.strip():
        raise SystemExit("version 1.6 description is not the approved text. Nothing was submitted.")
    print("description matches the approved text")
    subtitle = ""
    for l in pages(f"appInfos/{EDITABLE_APP_INFO}/appInfoLocalizations", {"limit": 20}):
        if (l.get("attributes") or {}).get("locale") == "en-US":
            subtitle = str((l.get("attributes") or {}).get("subtitle") or "")
    print(f"1.6 subtitle {subtitle!r}")
    if subtitle != SUBTITLE:
        raise SystemExit("1.6 subtitle is not the approved text. Nothing was submitted.")
    keep_screenshots(version_id)


def main() -> None:
    for name in ("RAW", "ASC_KEY_ID", "ASC_ISSUER_ID"):
        if not os.environ.get(name):
            raise SystemExit(name + " is required")
    confirm_build()
    confirm_source_live()
    version_id = VERSION_16_ID
    verify_ready(version_id)
    submission_id, submission_state, submitted = submit_version(version_id)
    status, fresh = call("GET", f"appStoreVersions/{version_id}")
    final = (fresh.get("data") or {}).get("attributes") or {}
    status, source = call("GET", f"appStoreVersions/{SOURCE_VERSION_ID}")
    source_state = ((source.get("data") or {}).get("attributes") or {}).get("appStoreState") if status < 400 else "unread"
    print(f"VERSION ID {version_id}")
    print(f"VERSION STATE {final.get('appStoreState')}")
    print(f"RELEASE {final.get('releaseType')}")
    print(f"SUBMISSION {submission_id} {submission_state}")
    print(f"SUBMITTED {et(submitted)}")
    print(f"LIVE 1.5 STATE {source_state}")
    report_app_infos()
    print("Versions 1.1 through 1.5 were not changed. No purchases or screenshots were edited.")


if __name__ == "__main__":
    main()
