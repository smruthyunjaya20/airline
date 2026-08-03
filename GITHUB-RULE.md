## Git Rules

### Rule 1 — Push changes to remote

Source of changes is ALWAYS the current branch's working tree — staged,
unstaged, and committed-unpushed files together, batched into one commit.

1. `git status` — show summary of file states first.
2. `git add -A`.
3. Commit message:
    - Use it if I gave one.
    - Otherwise, infer a short, accurate one from the diff.
4. Determine destination branch:
   a. If I named an existing branch → `git checkout <branch>`, then push
   the batched commit there.
   b. If I named a branch that does NOT exist → create it, with a prefix
   inferred from context in my prompt:
    - If context implies testing/QA (words like "test", "testing",
      "qa") → `feature_test/<name>`
    - Otherwise (default) → `feature_develop/<name>`
      Branch off `develop` for this creation. If I didn't give an exact
      name, infer a short slug from the diff/context.
      c. If I gave NO branch information at all → stay on the current
      branch, do not create or switch anything. Just commit and push
      to whatever branch I'm already on.
5. Push:
    - New branch/no upstream: `git push -u origin <branch>`
    - Existing upstream: `git push`
6. Report: branch pushed to, commit hash, commit message used, remote URL.

Never push directly to `main` or `develop` without explicit confirmation,
even under rule 4c (current-branch push) — check the branch name first.

### Rule 2 — Raise a PR

PR creation always needs a source and a destination branch.

- **Standalone PR request** (no push happened in this same request):
    - Source = the branch I specify, or my current branch if I don't name one.
    - Destination = the branch I specify.
    - If destination is not given, ask me once rather than assuming `main`.

- **Combined push + PR request** (I ask for both in the same message,
  e.g. "push this and open a PR to main"):
    - Source = whatever branch Rule 1 just pushed to (don't ask me again,
      it's already determined by the push outcome).
    - Destination = whatever I specified in the request.
    - If I didn't specify a destination even here, ask me once.

- PR title:
    - `develop-<slug>` when source branch is under `feature_develop/`
    - `test-<slug>` when source branch is under `feature-test/`
    - Otherwise, use the branch name as-is for the title, prefixed with
      the destination context if unclear.

- Before creating: check `gh pr list --head <source-branch>`.
    - Exists → report URL, don't duplicate.
    - Doesn't exist → `gh pr create --base <destination> --head <source> --title "..." --body "..."`.

### Universal guardrails
- Never push directly to `main` or `develop` without explicit confirmation.
- Never split one logical change into multiple commits by file state.
- Always show `git status` before committing.
- If context is genuinely ambiguous (can't tell prefix, can't tell
  destination), ask once rather than guessing.
