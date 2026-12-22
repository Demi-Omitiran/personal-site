---
title: "Cutting p95 from 120s to 5s"
weight: 2
company: "BT Group · Telecom"
metric: "~96%"
metricLabel: "faster p95 response time (120s → 5s) for 200+ internal users"
context: "A critical internal feature had become too slow for the people who depend on it."
did:
  - "Measured a p95 baseline before changing anything"
  - "Profiled the slow path and refactored it [add what you changed]"
  - "Verified the result against the baseline"
tech: ["Ruby on Rails", "RSpec", "PostgreSQL", "GitLab CI"]
draft: true
---

## The problem

[What was broken or missing, who it affected, and why it mattered.]

## The approach

[What you measured or tried first, the decisions you made and why.]

## The outcome

[The result, how you know, and what you would do differently.]
