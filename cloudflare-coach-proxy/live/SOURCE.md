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
