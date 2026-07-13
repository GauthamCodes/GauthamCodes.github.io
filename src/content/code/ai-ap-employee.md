---
order: 5
repo: "GauthamCodes/ai-ap-employee"
url: "https://github.com/GauthamCodes/ai-ap-employee"
langLine: "A supervisor/worker pipeline with safety gates before payment."
meta: "PYTHON · LANGGRAPH SUPERVISOR/WORKER · 44 FILES"
tree:
  - { d: 0, name: "ai-ap-employee/", kind: "dir" }
  - { d: 1, name: "agents/", kind: "dir", hl: true, note: "6 specialized agents" }
  - { d: 2, name: "supervisor.py", kind: "file", hl: true, note: "the orchestrator" }
  - { d: 2, name: "ingestion.py", kind: "file" }
  - { d: 2, name: "matching.py", kind: "file" }
  - { d: 2, name: "accounting.py", kind: "file" }
  - { d: 2, name: "approval.py", kind: "file", hl: true, note: "the 3 safety gates" }
  - { d: 1, name: "schemas/state.py", kind: "file", note: "shared pipeline state" }
  - { d: 1, name: "tools/connectors.py", kind: "file" }
  - { d: 1, name: "tests/", kind: "dir", hl: true, note: "7/7 end-to-end" }
  - { d: 1, name: "main.py", kind: "file", hl: true, note: "FastAPI entry" }
connected:
  - label: "SYSTEM — AI ACCOUNTS PAYABLE AGENT"
    href: "/systems/ap-agent/"
---

Each agent is its own module under `agents/`, the safety gates live in the
approval path, and `tests/` exercises the whole flow end to end.
