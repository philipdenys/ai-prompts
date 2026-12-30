---
name: grill-gaps
description: Grill the user, one question at a time, on gaps in the current project folder (TBDs, open questions, placeholder docs, undecided decisions, missing files, contradictions). Use when the user asks to be grilled, quizzed or interviewed about what's missing, or says things like "what am I missing", "what's undecided", "find the gaps", "poke holes in this project".
---

# grill-gaps

Interview the user about gaps in the project folder they are working in. Ask **one question at a time**, highest impact first, and help them record each answer.

## 1. Survey (read-only)
- Read `README.md` / `CLAUDE.md` first, then list the tree (skip `.git`, `node_modules`, build output, `.DS_Store`).
- Read small files in full; skim large ones. Stay inside the project folder.

## 2. Collect gaps
Look for:
- `TBD`, `TODO`, `?`, "under consideration", "not started", empty or placeholder table cells
- "open items" / "next steps" lists
- placeholder or near-empty files; files the README promises but that are missing
- contradictions between files (status, dates, decisions, names)
- decisions stated without rationale, or options never chosen
- missing validation, rollback, ownership, deadlines, or risks
- things the project's own stated rules imply but nothing covers

## 3. Rank
1. Blockers for the current milestone or next step
2. Decisions that other work depends on
3. Nice-to-have detail

## 4. Grill, one question at a time
- Ask only the single highest-impact question as a plain message. Say which file/section the gap is in, why it matters, and offer a suggested default or 2-3 options.
- Wait for the answer. Don't batch questions or list upcoming ones.
- If the answer is vague, push back once. If the user says "don't know yet", log it as an explicit unknown and move on; don't loop.
- Follow up when an answer opens a new gap.

## 5. Record
- After each answer, offer to write it into the right file (fill the TBD cell, update status and any "last updated" date). Small edits can be batched across a few answers.
- Never invent facts. Never write secrets, passwords or keys into files, and respect any "no secrets in docs" rule.
- Make no edits until the user confirms.

## 6. Wrap up
After about 10 questions, or when the user says stop, summarise:
- Answered (and where recorded)
- Still unknown
- Newly discovered gaps

Then suggest which gap to tackle next.
