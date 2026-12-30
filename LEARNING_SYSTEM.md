# VOLT FORGE — Engineering Academy Learning System

## Overview

The **Learn / Engineering Academy** (`/learn`) pairs every interactive laboratory (`LAB-01` through `LAB-20`) with a structured, textbook-style engineering course across five schools:

- **School A — Semiconductor & Microelectronics:** LAB-01, LAB-02, LAB-15, LAB-16, LAB-19, LAB-20
- **School B — Digital & Integrated Systems:** LAB-03, LAB-04, LAB-07, LAB-08
- **School C — Analog & Electronics:** LAB-05, LAB-13, LAB-17
- **School D — Signals & Communication:** LAB-06, LAB-09, LAB-10, LAB-11, LAB-18
- **School E — Electromagnetics & Automation:** LAB-12, LAB-14

## Routes

- `/learn` — Academy Dashboard (metrics, recommended next lesson, 5-school catalog, search & filters).
- `/learn/[courseId]` — Course Syllabus, Final Course Assessment, and Laboratory Launcher.
- `/learn/[courseId]/chapter/[chapterId]` — Textbook Chapter Reader with KaTeX equations, SVG diagrams, worked numerical examples, and 5-question Knowledge Check.
- `/learn/progress` — 5-Stage Academic Learning Timeline.
- `/learn/certificates` — Certificate Eligibility Verification, Landscape Certificate Preview, and Print/Save-as-PDF Export.

## Completion & Persistence Rules

- **Chapter Completion:** Student must mark the chapter read (or submit the quiz) AND pass the Knowledge Check with **≥ 70%**.
- **Duplicate-XP Guard:** Chapter and course badges are stored by unique ID in `useLearningStore` (`volt-forge-learning-v1`), preventing duplicate XP awards on revisit.
- **Certificate Eligibility:** Requires all 20 courses completed (all chapters passed + final assessment ≥ 70% + corresponding practical lab mission satisfied). Issued certificates are locally verified (`verificationMode: "local"`).
