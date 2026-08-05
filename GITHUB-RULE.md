## Git Rules

### Context — User Story Documents

When I refer to a document named `user_story_<number>` (e.g. `user_story_42`),
read that file first before any git operation. Extract:
- **Story number** → used in branch name and PR title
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

   `<story_number>_<name>`

    - `<story_number>` = from document name if a user story is in context,
      else omit this segment.
    - `<name>` = slug I gave, or inferred from document title/summary, or
      inferred from diff — short, lowercase, underscores.
    - Branch off `develop`.

   c. If I gave NO branch information at all → stay on current branch,
   do not create or switch. Just commit and push as-is.

5. Before committing or pushing, respect all repository Git hooks
   (including Husky, pre-commit, pre-push, lint-staged, commitlint,
   formatting, lint, type-check, build, test, or any other configured hook).

   **If any hook fails:**

   **If the failure is caused by files or code created or modified by the agent during the current task:**
    - Automatically analyze the hook output.
    - Fix the reported issue(s).
    - Run any required formatter, linter, type-checker, tests, or build.
    - Retry the Git operation.
    - Repeat until all hook validations pass.
    - Do **not** ask the user to fix issues introduced by the current task.

   **If the failure is caused by code or files unrelated to the current task:**
    - Do **not** modify unrelated files just to satisfy the hooks.
    - Stop the Git operation.
    - Clearly explain:
        - which hook failed,
        - which files/components are causing the failure,
        - that the failure is unrelated to the current task,
        - and that the repository issue must be fixed before commit or push can continue.

   Never bypass Git hooks using `--no-verify` unless I explicitly instruct you to do so.

6. Push:
    - New branch / no upstream: `git push -u origin <branch>`
    - Existing upstream: `git push`

7. Report:
    - branch pushed to
    - commit hash
    - commit message used
    - remote URL

Never push directly to `main` or `develop` without explicit confirmation,
even under rule 4c — check the branch name first.

---

### Rule 2 — Raise a PR

PR creation always needs a source and a destination branch.

PR title pattern:

`<story_number>_<name>`

- `<story_number>` = from document name if a user story is in context,
  otherwise omit.
- `<name>` = name I gave, or inferred from document title/summary, or
  inferred from branch slug.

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

  `gh pr create --base <destination> --head <source> --title "<story_number>_<name>" --reviewer <username> --body-file /tmp/pr_body.md`

---

### Naming & reviewer examples

| Document | Type inferred | Name given | Branch | PR title | Reviewer |
|---|---|---|---|---|---|
| user_story_42 | development | "user login" | `42_user_login` | `42_user_login` | Manav-EPAM |
| user_story_7 | refactor | "auth module" | `7_auth_module` | `7_auth_module` | smruthyunjaya20 |
| user_story_15 | development | _(none given)_ | `15_<inferred>` | `15_<inferred>` | Manav-EPAM |
| _(no document)_ | development | "css changes" | `css_changes` | `css_changes` | Manav-EPAM |
| _(no document)_ | refactor | "cleanup auth" | `cleanup_auth` | `cleanup_auth` | smruthyunjaya20 |

---

### Universal guardrails

- Always read the user story document before any git operation when one
  is referenced or in context.
- Never push directly to `main` or `develop` without explicit confirmation.
- Never split one logical change into multiple commits by file state —
  batch everything into one commit.
- Always show `git status` before committing.
- Always assign the correct reviewer on every PR — never skip this step.
- Always respect Husky, pre-commit, pre-push, lint-staged, commitlint, formatting, lint, type-check, build, test, and any other configured Git hooks.
- Automatically fix any hook failures caused by files or code created or modified during the current task, retrying until all hooks pass.
- If a hook fails because of unrelated existing repository issues, stop the Git operation and clearly explain why it cannot continue.
- Never bypass Git hooks using `--no-verify` unless explicitly instructed by the user.
- If context is genuinely ambiguous (can't determine type, can't determine
  destination), ask once rather than guessing.
