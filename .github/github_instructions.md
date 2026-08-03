# Git Push Procedure via MCP GitHub Tools

Repo: `smruthyunjaya20/airline`. Use when asked to commit/push changes — handles both
uncommitted edits and local commits not yet pushed.

## Step 1 — Get branch
```powershell
git branch --show-current
```

## Step 2 — Collect changed files (both cases)
```powershell
git status --porcelain                        # uncommitted edits
git log origin/<branch>..HEAD --name-only      # committed but unpushed
```
Merge both file lists (dedupe). If both are empty: "No changes to push."

## Step 3 — Read current content
For each file in the merged list, read its **current on-disk content** (this is correct
whether the change is staged, unstaged, or already committed locally — `push_files`
always writes final content, so prior commit history on your machine doesn't matter).

## Step 4 — Push via `mcp_github_push_files`
```json
{
  "owner": "smruthyunjaya20",
  "repo": "airline",
  "branch": "<branch-name>",
  "message": "<user-provided or auto-generated commit message>",
  "files": [{ "path": "<file>", "content": "<current content>" }]
}
```

## Step 5 — Sync local repo
```powershell
git fetch origin
git pull origin <branch-name>
```
Clears local staged/unpushed state and aligns with the new remote commit.

## Step 6 — Report
| Branch | Commit SHA | Message | Files Pushed |
|---|---|---|---|

---
**Notes**
- MCP push bypasses local staging/commit history — it force-writes given file content as one new commit.
- Always run Step 5 after push, or local git will show phantom diffs against the new remote commit.
- Binary files: not supported (text content only).
- Push fails → verify owner/repo/branch match and branch exists remotely.
