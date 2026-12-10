# Activity 4 · Your first pull request (10 min)

**Agent:** Bot Mochi · **You leave with:** your project on GitHub

GitHub works like save points for code:

| Word | Means |
|---|---|
| Repository | The project's online home folder |
| Fork | Your own copy of someone's repository |
| Branch | A safe parallel copy where you try things |
| Commit | A save point with a message |
| Pull request | "Please review and add my work" |

## On a laptop (in the browser, no install)

1. Click **Fork** at the top of this repo.
2. In your fork, click the branch menu (says `main`), type `team/your-team-name` and create the branch.
3. Go to `submissions/_TEMPLATE/README.md` → copy all of it.
4. **Add file → Create new file**. Name it `submissions/your-team-name/README.md`, paste, and fill it in. (Tip: Bot Mochi in the CodeVerse app fills it in for you. Press *Copy README*.)
5. **Commit changes** with a message like `Add Durian Debuggers submission`.
6. Click **Contribute → Open pull request**.
7. Wait about a minute: Mochi Bot comments with a checklist. Fix anything marked ❌ and commit again.

## On a phone

Use the **Idea Submission** issue form ([Issues → New issue](../../../issues/new/choose)). Mochi Bot checks it too.

## Bonus for Codespaces users

```bash
git switch -c team/your-team-name
mkdir -p submissions/your-team-name
cp submissions/_TEMPLATE/README.md submissions/your-team-name/
git add submissions/your-team-name
git commit -m "Add our submission"
git push -u origin team/your-team-name
```
