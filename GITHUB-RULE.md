## Git Rules

### Context — User Story Documents

When I refer to a document named `user_story_<number>` (e.g. `user_story_42`),
read that file first before any git operation. Extract:
- **Story number** → used in branch name
- **Task title/summary** → used as slug if I don't give a name
- **Nature of work** → decide between `development` or `refactor`:
    - `refactor` if the document describes restructuring, cleanup, renaming,
      improving existing code without new functionality
    - `development` if the document describes new features, new screens,
      new APIs, new behaviour, bug fixes, or anything additive
    - When genuinely unclear from the document, default to `development`

These three values feed into branch naming, PR naming, commit messages,
and reviewer assignment below.

---

### Rule 1 — Push changes to remote

Source of changes is ALWAYS the current branch's working tree — staged,
unstaged, and committed-unpushed files together, batched into one commit.

1. `git status` — show summary of file states first.
2. `git add -A`.
3. Commit message:
    - Use it if I gave one.
    - If a user story document is in context, infer from its title/summary.
    - Otherwise infer a short, accurate one from the diff.
4. Determine destination branch:
   a. If I named an existing branch → `git checkout <branch>`, push
   batched commit there.
   b. If I named a branch that does NOT exist → create it using this pattern:
   `feature/<type>/<story_number>_<name>`
    - `<type>` = `development` or `refactor` (inferred from document or
      context in my prompt — see Context section above)
    - `<story_number>` = from document name if a user story is in context,
      else omit this segment
    - `<name>` = slug I gave, or inferred from document title/summary, or
      inferred from diff — short, lowercase, underscores
    - Branch off `develop`
      c. If I gave NO branch information at all → stay on current branch,
      do not create or switch. Just commit and push as-is.
5. Push:
    - New branch / no upstream: `git push -u origin <branch>`
    - Existing upstream: `git push`
6. Report: branch pushed to, commit hash, commit message used, remote URL.

Never push directly to `main` or `develop` without explicit confirmation,
even under rule 4c — check the branch name first.

---

### Rule 2 — Raise a PR

PR creation always needs a source and a destination branch.

PR title pattern: `<type>/<name>`
- `<type>` = `development` or `refactor` (same decision as branch — infer
  from document or context)
- `<name>` = name I gave, or inferred from document title/summary, or
  inferred from branch slug — short, lowercase, spaces allowed in title

**Reviewer assignment — always apply, no exceptions:**
- `development` type → add reviewer `Manav-EPAM`
- `refactor` type → add reviewer `smruthyunjaya20`
- Use `--reviewer <username>` flag in the `gh pr create` command.
- If a PR already exists and was created without the correct reviewer,
  add them via `gh pr edit <url> --add-reviewer <username>`.

**Standalone PR request** (no push in this same request):
- Source = branch I specify, or current branch if I don't name one.
- Destination = branch I specify. If not given, ask me once.
- If a user story document is in context, use it to populate PR title
  and body automatically.

**Combined push + PR request** (e.g. "push and open a PR to main"):
- Source = whatever branch Rule 1 just pushed to — don't ask again.
- Destination = what I specified. If not given, ask me once.
- PR title and body inferred from document if available.

**PR body** — when a user story document is in context, auto-populate:

## Story
user_story_<number> — <document title>

## Summary
<one paragraph inferred from document task description>

## Changes
<bullet list inferred from the diff or document scope>

## Type
- [ ] development
- [ ] refactor
  (check the relevant one based on inferred type)

Before creating: check `gh pr list --head <source-branch>`.
- Exists → report URL, don't duplicate (push already updated it).
  Check if correct reviewer is assigned — if not, add via
  `gh pr edit <url> --add-reviewer <username>`.
- Doesn't exist →
  `gh pr create --base <destination> --head <source> --title "..." --reviewer <username> --body-file /tmp/pr_body.md`

---

### Naming & reviewer examples

| Document | Type inferred | Name given | Branch | PR title | Reviewer |
|---|---|---|---|---|---|
| user_story_42 | development | "user login" | `feature/development/42_user_login` | `development/user_login` | Manav-EPAM |
| user_story_7 | refactor | "auth module" | `feature/refactor/7_auth_module` | `refactor/auth_module` | smruthyunjaya20 |
| user_story_15 | development | _(none given)_ | `feature/development/15_<inferred>` | `development/<inferred>` | Manav-EPAM |
| _(no document)_ | development | "css changes" | `feature/development/css_changes` | `development/css_changes` | Manav-EPAM |
| _(no document)_ | refactor | "cleanup auth" | `feature/refactor/cleanup_auth` | `refactor/cleanup_auth` | smruthyunjaya20 |

---

### Universal guardrails
- Always read the user story document before any git operation when one
  is referenced or in context.
- Never push directly to `main` or `develop` without explicit confirmation.
- Never split one logical change into multiple commits by file state —
  batch everything into one commit.
- Always show `git status` before committing.
- Always assign the correct reviewer on every PR — never skip this step.
- If context is genuinely ambiguous (can't determine type, can't determine
  destination), ask once rather than guessing.
