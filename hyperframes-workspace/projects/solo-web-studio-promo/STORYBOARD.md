# Storyboard — Solo Web Studio Automation Pack Launch Reel

## Visual Identity & LOOK Line
- **Aesthetic:** Independent Swiss-editorial software studio (Linear / Vercel / Raycast craft). Orthographic 1:1 pixel-sharp UI choreography — zero fake 3D-tilted screens, zero generic stock dashboards, zero invented features.
- **Palette (Derived directly from `Solo-Web-Studio-Operations-Template.xlsx` & `Website-Form-Example.html`):**
  - Dark Studio Obsidian: `#0B1220` (blueprint grid `#172338`)
  - Studio Slate Navy: `#1F3A5F` (exact button/header hex from source pack)
  - Automation Signal Teal: `#2A9D8F` (exact accent hex from source workbook)
  - Light Editorial Workspace: `#F4F7FB` / `#FFFFFF` with `#D0D7DE` crisp hairline borders
  - Alert Amber (manual chaos state): `#F59E0B` / `#FFF8E1`
- **Typography:** **Space Grotesk** (display 700), **Inter** (UI 400–600), **JetBrains Mono** (node specs, JSON keys, tab codes, status tags).
- **Format:** `1080 × 1920` (9:16 vertical), `30 fps`, `26.0s` (`780` frames), Instagram Reels safe-zone compliant.

## Opening Hook Rationale
- **Rejected:** Slow logo intro; long 11-word opening sentence (*"Running a web studio alone shouldn't feel like running five departments."*) which exceeds 0.5s mobile scroll-stop window.
- **Chosen:** Immediate dark-grid interface tension on Frame 0 showing the **5 real manual studio tasks** (`Lead Capture`, `Onboarding`, `Milestones`, `Feedback`, `Uptime`) queued in amber above *"One founder. Five jobs."* At `1.18s`, a studio cursor triggers an automated pulse that routes all 5 rows along glowing teal Bezier wires into one clean n8n workflow hub (*"Automate the studio."*).

## 6-Scene Breakdown (26.0s)

| Scene | Time | World | Real Product Assets Featured | Key Motion & Audio Sync |
| :--- | :--- | :--- | :--- | :--- |
| **01 · Hook & Problem → Resolution** | `0.0–3.4s` | Dark Obsidian (`#0B1220`) | The 5 real workflow domains from `README.md` | 5 amber tasks queue (`0.15–0.55s`) → cursor triggers hub (`1.18s`, relay snap + sub drop) → all 5 route via teal Bezier paths → push into WF 01. |
| **02 · Lead Capture Flow (WF 01)** | `3.4–8.2s` | Light Workspace (`#F4F7FB`) | `Website-Form-Example.html` fields (`Name`, `Email`, `Service`, `Budget`) + real `01-Website-Lead-Capture.json` nodes (`Website Form Webhook` → `Validate and Normalise` → `Append Lead to Leads Sheet` → `Email Owner - New Lead`) | Cursor clicks `Send enquiry` (`4.32s`) → glowing teal signal packet travels across real n8n node wires → `Leads` row `EX-LEAD-001` appends live. |
| **03 · Client Onboarding (WF 02)** | `8.2–12.8s` | Deep Studio Navy (`#0F1D33`) | `02-Client-Onboarding.json` pipeline (`Check Duplicate` → `Create Client Folder` → `Prepare Subfolders` → `Record Client` → `Email Client - Welcome`) + exact real Google Drive subfolders (`Assets`, `Deliverables`, `References`, `Documents`) | Execution trace triggers Drive folder tree — 4 real subfolders build sequentially with 4 ascending crystalline pings (`9.45–10.26s`) + Welcome email sent. |
| **04 · Operations Hub (WF 03, 04, 05)** | `12.8–17.6s` | Light Workspace (`#F4F7FB`) | `Solo-Web-Studio-Operations-Template.xlsx` all 5 real tabs (`Leads`, `Clients`, `Milestones`, `Feedback`, `Uptime`) + live `08:00 UTC` Milestone digest, `approved`/`revision_requested` Feedback log, and `Every 5 min` `200 OK` Uptime monitor | Interactive spreadsheet switches cleanly across `Milestones` (`12.8s`) → `Feedback` (`14.4s`) → `Uptime` (`15.9s`) as real status cells update live. |
| **05 · Pack Contents & Safety** | `17.6–22.0s` | Dark Obsidian (`#0B1220`) | Real ZIP manifest (`5 n8n JSON Workflows`, `1 Operations XLSX`, `10 PDF Setup Guides`, `Example Form & Payloads`) + real safety flags (`inactive`, `testMode = true`, `dryRun = true`, built-in nodes only) | Staggered file manifest slides in alongside live `Workflow Configuration` safety card highlighting `testMode` and `dryRun` switches (`19.45s`, `20.15s`). |
| **06 · Reveal & CTA** | `22.0–26.0s` | Obsidian + Navy Glow | **Solo Web Studio Automation Pack** (`v1.0.0`), *"5 n8n Workflows · Ops Sheet · 10 PDF Guides"*, honest compatibility note (*"For n8n 2.x + Google Workspace · Independent Pack"*) | 5 geometric nodes converge into the Studio Crest → title locks in → cursor clicks *"Get the Automation Pack"* (`24.12s`) triggering teal fill confirmation, held to `26.0s`. |
