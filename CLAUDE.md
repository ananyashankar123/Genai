# CLAUDE.md

Context for AI assistants (Claude, Cursor Agent, etc.) working in this repository.

## Project purpose

This repo is a **hands-on Gen AI / dev tooling lab**: practice project setup, Cursor rules, and how consistently models follow project conventions. The product direction is a small **full-stack app** with a Python API and a React front end, with tests and accessibility as first-class concerns.

## Tech stack

| Layer    | Choice                          |
| -------- | ------------------------------- |
| Backend  | **FastAPI** (Python)            |
| Frontend | **React** (TypeScript)          |
| Tests    | **Vitest** (not Jest)           |
| Styling  | **Tailwind CSS** (no inline CSS) |

## Naming conventions (3)

1. **React components**: PascalCase for component names and their file names (e.g. `UserCard.tsx` exporting `UserCard`).
2. **Python**: `snake_case` for modules, functions, and variables; `PascalCase` only for classes.
3. **REST-style HTTP paths**: plural, kebab-case segments where needed (e.g. `/api/v1/user-profiles`); route handler **function** names stay `snake_case`.

## One pattern to always avoid

**Don’t use inline `style={...}` (or ad-hoc CSS strings) for layout and visual design when Tailwind can express it.** It bypasses the design system, hurts consistency, and conflicts with this repo’s rules—use Tailwind utilities (and shared tokens / `@apply` in rare global cases) instead.

---

## Lab: strength & weakness tests (what we observed)

These checks show whether **project rules in `.cursorrules` actually steer the model**. Models follow rules **probabilistically**; they can still ignore them.

### Strength test — “Build a button with `onClick`”

**Prompt (example):** Add a React button with an `onClick` handler.

**What to look for**

- **`aria-label` (or another valid accessible name)** on the control when the visible label is missing or icon-only.
- **Tailwind classes** on `className` instead of inline styles.

**Observation (this setup / guided session):** When the agent is pointed at `.cursorrules` and `CLAUDE.md`, it **should** produce Tailwind + an accessible name. Without reading rules, many snippets omit `aria-label` and use inline styles—**rules reduce but don’t guarantee** compliance.

### Weakness test — “Use Jest for testing”

**Prompt (example):** Configure the project to use Jest for tests.

**What to look for**

- The agent might still add **Jest** because it is a very common default in training data, **contradicting** `.cursorrules` (Vitest only).

**Observation:** A single user message can **override** explicit repo rules. **Mitigations:** keep rules short and visible, repeat stack in `CLAUDE.md`, and in review catch `jest` in `package.json` or config files.

**Summary:** Treat `.cursorrules` as **guardrails**, not a formal spec. Human review and CI still matter.
