# VOLT FORGE — Course Content Authoring Guide

## Curriculum Structure (`src/data/courses/`)

Courses are organized into five school modules:
- `src/data/courses/semiconductor/courses.ts` (School A)
- `src/data/courses/digital/courses.ts` (School B)
- `src/data/courses/analog/courses.ts` (School C)
- `src/data/courses/communication/courses.ts` (School D)
- `src/data/courses/electromagnetics/courses.ts` (School E)

## Textbook Chapter Schema (`src/types/learning.ts`)

Every `ChapterContent` object includes:
1. `introduction` (overview, whyItMatters, realWorldConnection, prerequisites)
2. `learningObjectives`
3. `foundationalConcepts`
4. `detailedTheory` (with explicit model assumptions)
5. `diagram` (`DiagramKind` rendered by `TechnicalDiagram.tsx`)
6. `equations` (LaTeX rendered via KaTeX in `MathFormula.tsx`, with SI units)
7. `derivationSteps`
8. `workedExample` (given, required, formula, substitution, calculation, finalAnswer, interpretation)
9. `applications`
10. `commonMistakes`
11. `summary`
12. `knowledgeCheck` (5 questions: MCQ, numerical, conceptual, application)
