---
order: 5
repo: "GauthamCodes/ai-ap-employee"
url: "https://github.com/GauthamCodes/ai-ap-employee"
langLine: "PYTHON · LANGGRAPH SUPERVISOR/WORKER · 44 TRACKED FILES"
tree: |
  ai-ap-employee/
  ├── agents/               supervisor, ingestion, matching,
  │                         accounting, approval
  ├── schemas/state.py      the shared pipeline state
  ├── tools/connectors.py   external-system stubs
  ├── tests/                end-to-end scenarios (7/7)
  ├── demo/run_demo.py
  └── main.py               FastAPI entry
connected:
  - label: "SYSTEM — AI ACCOUNTS PAYABLE AGENT"
    href: "/systems/ap-agent/"
---

The supervisor/worker pipeline as code: each agent is its own module under
`agents/`, the safety gates live in the approval path, and `tests/` exercises
the whole flow end to end.
