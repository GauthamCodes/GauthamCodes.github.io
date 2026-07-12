---
index: "07"
title: "AI Accounts Payable Agent"
metaLine: "LangGraph / Multi-agent"
year: "2026"
hook: "Six agents, three safety gates, seven passing tests."
subtitle: "Multi-agent invoice-processing pipeline"
status: "SOFTWARE"
myScope:
  - "Supervisor/worker LangGraph graph — six specialized agents"
  - "Three-gate safety design between invoice and payment"
  - "FastAPI endpoint + end-to-end pytest suite (integrated GPT-4o)"
connected:
  - label: "REPOSITORY, EXPLAINED"
    href: "/code/#ai-ap-employee"
  - label: "ALL SYSTEMS + EARLIER BUILDS"
    href: "/systems/"
treatment: "compact"
repo: "https://github.com/GauthamCodes/ai-ap-employee"
draft: false
sheet:
  - ["PATTERN", "Supervisor / worker — one orchestrator routing six specialized agents"]
  - ["SAFETY", "Three hard gates between an invoice arriving and money moving"]
  - ["API", "FastAPI REST endpoint wrapping the whole pipeline"]
  - ["TESTS", "7/7 pytest — the pipeline is exercised end to end, not vibes-checked"]
  - ["STACK", "LangGraph + GPT-4o"]
---

<!-- Compact page (§5.3). No photographic media exists; the page renders a
     small static architecture diagram (one --signal accent, per §4). -->
