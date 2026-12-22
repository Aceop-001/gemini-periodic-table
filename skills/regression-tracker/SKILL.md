---
name: regression-tracker
description: Isolate the cause of a software regression and design a reproducible check.
---

# Regression tracker

1. Collect expected behavior, observed behavior and the smallest reproducible example.
2. Trace the data flow and rank two likely causes. For each, propose one check that would rule it out.
3. Use available local tests to verify the leading explanation. Keep tests intact. Report the smallest proposed patch, supporting evidence and remaining uncertainty.
