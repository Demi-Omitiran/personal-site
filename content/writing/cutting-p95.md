---
title: "Cutting p95 from 120s to 5s"
date: 2026-12-18
description: "How profiling one slow internal feature took its p95 response time down by about 96%, and what I'd check first next time."
tldr: "[One or two sentences: what was slow, what caused it, and the fix.]"
tags: [performance, profiling]
draft: true
---

An internal feature used by 200+ people across the business had become painfully slow: at p95, a request took around two minutes. [Describe what the feature does and why people depended on it.]

## Measure before changing anything

[How you measured the baseline, and why p95 rather than the average.] A quick way to time a single request from the terminal:

```bash
curl -o /dev/null -s -w '%{time_total}s\n' \
  https://[internal-host]/[slow-endpoint]
```

## What the profile showed

[What the profiler pointed at: queries, N+1 loads, serialisation, external calls.]

> [A short pull quote: the one insight a reader should remember.]

## The fix

[The refactor, step by step, and how you checked it was correct.]

## Results

| Metric            | Before | After |
|-------------------|-------:|------:|
| p95 response time | ~120s  | ~5s   |
| [Another metric]  | [–]    | [–]   |

## What I'd check first next time

- [Lesson one]
- [Lesson two]
