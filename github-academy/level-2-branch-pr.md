# 🌿 Level 2 · Branches and pull requests (15 min)

**Goal:** submit your team's project to **this repo** the way real developers do, and get it checked by Mochi Bot.

```mermaid
gitGraph
  commit id: "kit"
  branch team/durian-debuggers
  checkout team/durian-debuggers
  commit id: "Add submission"
  commit id: "Fix: add live link"
  checkout main
  merge team/durian-debuggers id: "Merged! 🎉"
```

| # | Where | Do this | ✅ Check |
|:---:|---|---|---|
| 1 | This repo, top right | Click **Fork** → **Create fork**. You now have your own copy. | The URL shows `github.com/YOU/codeverse-hackathon-kit` |
| 2 | In **your fork**, the branch button (says `main`) | Type `team/your-team-name`, then click **Create branch**. | The button now shows your branch name |
| 3 | Open `submissions/_TEMPLATE/README.md` | Click the **copy** icon (Copy raw file). | — |
| 4 | Back on your branch: **Add file → Create new file** | Name: `submissions/your-team-name/README.md`. Paste and fill it in. 💡 Bot Mochi in the CodeVerse app can fill it for you: press **Copy README**. | The `/` in the name creates folders automatically |
| 5 | **Commit changes…** | Message: `Add our submission`. Commit to **your team branch**, not main. | — |
| 6 | Yellow bar: **Compare & pull request** | Base repository: **this kit**, base `main`. Fill the PR checklist. Click **Create pull request**. | You see your PR page |
| 7 | Wait about 1 minute | **Mochi Bot** comments with ✅ / ❌. Fix each ❌ by editing your file on the same branch. | The comment updates to 🎉 *Ready for the judges!* |

### What a review looks like

> 🤖 **mochi-bot** commented
> ✅ Problem statement has all 5 blanks
> ❌ Live link starts with https://: paste your share link after **Live link:**
> 💡 One number for impact

Fix → commit → the bot re-checks. That loop is called **code review**, and it is how every tech company works.

**Only have a phone?** Use the [Idea Submission issue form](../../../issues/new?template=idea.yml) instead.

**Next:** [Level 3 · Issues and Projects →](level-3-issues-projects.md)
