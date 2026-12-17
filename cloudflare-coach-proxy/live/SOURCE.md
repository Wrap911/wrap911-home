# Live Coach worker source (deployed)

This folder is the source of the live worker `wrap911-coach-proxy`
(https://wrap911-coach-proxy.wrap911.workers.dev), which the trainer calls.
It comes from branch cursor/worker-trial-doctor-3day (commit 5ad2a6e) and matches
the deployed bundle. It has the license, email restore, Problem Doctor and crew
email routes.

The `worker.js` one folder up is an older coach-only copy. Do not deploy it over
the live worker. Deploy from this folder with `npx wrangler deploy`.

2026-12-16: removed box trucks from the Coach and Problem Doctor prompts and added
"The WRAP 911 trainer has no box truck module." Deployed as version
2c4e8a2f-1e6f-473c-b3f8-b9e5098ac01a.

2026-12-16 (later): removed box truck wording from the Problem Doctor playbook and
prompt ("Rivets on trailers and riveted panels", "Van and trailer panel layout",
"Rivet heads on trailers and vans", "flat sides"). "box truck" stays only as a
hidden match keyword so those queries still pull the rivet and layout entries.
Doctor lesson_keywords chips never include "box truck". Deployed as version
9efbbe15-c73c-496e-a517-b9ecd965b48c.
