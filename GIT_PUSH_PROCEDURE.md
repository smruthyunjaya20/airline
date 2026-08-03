# Git Push Procedure via MCP GitHub Tools

This document outlines the step-by-step procedure for pushing local changes to the remote repository using MCP GitHub tools. Agents should follow this procedure when asked to commit and push changes.

## Prerequisites

- GitHub MCP tools are available
- Repository: `smruthyunjaya20/airline`
- Current branch: Check with `git branch --show-current`

---

## Procedure

### Step 1: Check for Modified Files

Run the following command to identify changed files:

```powershell
git status --porcelain
```

**Expected output:** List of modified files (e.g., ` M styles/fonts.css`)

If no files are modified, inform the user: "No changes to commit."

---

### Step 2: Get Current Branch Name

```powershell
git branch --show-current
```

**Store this value** - it will be used as the `branch` parameter in Step 4.

---

### Step 3: Read Content of Modified Files

For each modified file, read its full content. This content will be pushed to GitHub.

**Example:** If `styles/fonts.css` is modified, read the entire file content.

---

### Step 4: Push Files Using MCP GitHub

Use the `mcp_github_push_files` tool with these parameters:

| Parameter | Value |
|-----------|-------|
| `owner` | `smruthyunjaya20` |
| `repo` | `airline` |
| `branch` | (from Step 2) |
| `message` | User-provided commit message |
| `files` | Array of `{path, content}` objects |

**Example:**
```json
{
  "owner": "smruthyunjaya20",
  "repo": "airline",
  "branch": "feature/test",
  "message": "your commit message",
  "files": [
    {
      "path": "styles/fonts.css",
      "content": "/* file content here */"
    }
  ]
}
```

---

### Step 5: Sync Local Repository

After MCP push succeeds, sync local repo with remote:

```powershell
git fetch origin
git pull origin <branch-name>
```

This ensures the local repo matches the remote and clears the IDE's source control panel.

---

### Step 6: Report Results

Provide a summary to the user:

| Detail | Value |
|--------|-------|
| Branch | `<branch-name>` |
| Commit SHA | `<sha from response>` |
| Commit Message | `<message>` |
| Files Pushed | `<list of files>` |

---

## Quick Reference Commands

```powershell
# Check status
git status --porcelain

# Get branch name
git branch --show-current

# Sync after MCP push
git fetch origin ; git pull origin <branch>
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| No modified files | Check if changes were already committed |
| MCP push fails | Verify owner, repo, and branch are correct |
| Local still shows changes | Run `git fetch` and `git pull` to sync |
| Permission denied | Verify GitHub authentication is configured |

---

## Notes

- MCP push bypasses local git staging - it pushes directly to GitHub
- Always sync local repo after MCP push to avoid conflicts
- Binary files cannot be pushed via MCP (text content only)
