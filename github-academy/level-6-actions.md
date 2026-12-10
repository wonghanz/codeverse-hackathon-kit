# ⚙️ Level 6 · GitHub Actions: build your own robot (15 min)

**Goal:** understand how Mochi Bot works, then make a tiny robot of your own.

```mermaid
sequenceDiagram
  participant You
  participant GitHub
  participant Bot as 🤖 Mochi Bot (Action)
  You->>GitHub: open a pull request
  GitHub->>Bot: "a PR was opened!" (event)
  Bot->>GitHub: read submissions/your-team/README.md
  Bot->>Bot: check the 5 blanks, link, 3 features
  Bot->>GitHub: post a comment ✅ / ❌
  GitHub->>You: notification
```

## Read Mochi Bot

Open [`.github/workflows/mochi-bot.yml`](../.github/workflows/mochi-bot.yml) and find:

| Line starts with | Means |
|---|---|
| `on:` | **When** the robot wakes up: a pull request or an issue |
| `permissions:` | **What** it may do: read code, write comments |
| `steps:` | **The recipe** it follows, one step at a time |

The rules themselves live in [`.github/scripts/mochi-check.js`](../.github/scripts/mochi-check.js).

## Make your own robot

| # | Where | Do this | ✅ Check |
|:---:|---|---|---|
| 1 | `my-first-repo` → **Add file → Create new file** | Name: `.github/workflows/hello.yml`. Paste the code below. Commit. | — |
| 2 | **Actions** tab | Watch the run turn 🟡 then 🟢. | A green tick |
| 3 | Click the run → **say-hi** | Read the log. | `Hello from my robot, YOUR-NAME!` |

```yaml
name: Hello robot
on: push
jobs:
  say-hi:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Hello from my robot, ${{ github.actor }}! You pushed to ${{ github.ref_name }}."
```

**Challenge:** change `on: push` to run every Monday with `schedule: - cron: "0 0 * * 1"`.

**Next:** [Level 7 · Master →](level-7-master.md)
