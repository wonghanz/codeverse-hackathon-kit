# ☁️ Level 5 · Codespaces and Copilot (15 min)

**Goal:** use a real code editor and terminal in your browser, with no installs, and an AI coach beside you.

| # | Where | Do this | ✅ Check |
|:---:|---|---|---|
| 1 | Your fork of this kit → green **Code** button → **Codespaces** tab | Click **Create codespace on main**. | VS Code opens in your browser |
| 2 | Terminal at the bottom | Type `git status` and press Enter. | "On branch main" |
| 3 | Terminal | Run the commands below, **one at a time**, and read what each one says. | Your branch is on GitHub |
| 4 | Left bar → Copilot chat (✨) | Ask: *"Explain what git commit does like I'm 15."* | Copilot explains (it follows `AGENTS.md`) |
| 5 | Copilot chat | Ask: *"Use the coach-mochi skill to check my problem statement: …"* | It coaches you instead of writing it for you |

```bash
git switch -c team/my-practice        # make and move to a new branch
echo "Hello from Codespaces" > hello.txt
git add hello.txt                      # choose what to save
git commit -m "Add hello file"         # make the save point
git push -u origin team/my-practice    # upload the branch to GitHub
```

| Command | Means |
|---|---|
| `git status` | What changed? |
| `git add` | Pick files for the next save point |
| `git commit -m "…"` | Save, with a message |
| `git push` | Upload to GitHub |
| `git pull` | Download teammates' changes |
| `git log --oneline` | Show the history |

> 💰 Codespaces and Copilot have free monthly limits. Stop your codespace when you finish: **Codespaces** menu → **Stop current codespace**.

**Next:** [Level 6 · Actions →](level-6-actions.md)
