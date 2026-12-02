# Git & GitHub Dual-Repo Workflow Guide

## Repository & Branch Setup

- **`origin`** (`https://github.com/shahriarkhansakib/wiring.qrew.git`): Actual / upstream repository.
- **`personal`** (`git@github.com:eaRatul/ea_crew_wiring.git`): Personal showcase repository connected to Vercel (`main` branch, Root Directory: `.` / repo root). *(Ensure Vercel Project Settings → General → Root Directory is blank / `.`.)*
- **`main`**: Tracks `origin/main` directly. Only approved features are merged and pushed here.
- **`personal/ratul`**: Local showcase branch tracking `personal/main`. Merging a `feature/*` branch here and pushing updates the Vercel showcase deployment.
- **`feature/*`** (e.g. `feature/theme-system`): Local feature branches created from `main` for active development.

```text
feature/<name> (created from main)
   ├──► merge into personal/ratul ──► personal/main (Vercel showcase)
   └──► merge into main (after maintainer approval) ──► origin/main
```

> **Note on `git push` from `personal/ratul`**: Because the local branch name (`personal/ratul`) differs from the remote branch name (`main`), either push explicitly with `git push personal personal/ratul:main` or run `git config push.default upstream` once so plain `git push` pushes to `personal/main`.

---

## Daily & Review Cycle

### 1. Sync `main` and Rebase `personal/ratul` Before Starting
```bash
git checkout main
git pull origin main

git checkout personal/ratul
git rebase main
git push --force-with-lease personal personal/ratul:main
```

### 2. Work Locally on a `feature/*` Branch
```bash
git checkout -b feature/<feature-name> main
# ... make edits and commit locally ...
```

### 3. Showcase on Vercel for Maintainer Review
```bash
git checkout personal/ratul
git merge feature/<feature-name>
git push personal personal/ratul:main
```
Vercel will rebuild from `personal/main` so the maintainer can inspect the live deployment.

### 4. After Maintainer Review

- **If changes are requested**:
  ```bash
  git checkout feature/<feature-name>
  # ... make fixes and commit ...

  git checkout personal/ratul
  git merge feature/<feature-name>
  git push personal personal/ratul:main
  ```

- **If approved (merge to actual `main`)**:
  Merge the approved `feature/<feature-name>` branch into `main` so personal-only files on `personal/ratul` (like this `GIT_WORKFLOW.md`) stay out of `origin/main`:
  ```bash
  git checkout main
  git pull origin main
  git merge feature/<feature-name>
  git push origin main

  # Rebase personal/ratul onto the updated main and update personal/main
  git checkout personal/ratul
  git rebase main
  git push --force-with-lease personal personal/ratul:main
  ```
  *(Optional: delete the completed local branch with `git branch -d feature/<feature-name>`.)*

- **If discarded / rejected**:
  `main` remains clean and untouched. Reset `personal/ratul` back to `main` (re-applying or keeping `GIT_WORKFLOW.md` if stored in its own commit) and update `personal/main`:
  ```bash
  git checkout personal/ratul
  git reset --hard main
  git push --force-with-lease personal personal/ratul:main

  # Optional: delete the rejected local feature branch
  git branch -D feature/<feature-name>
  ```
