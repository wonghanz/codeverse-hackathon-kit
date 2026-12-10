# CodeVerse Hackathon Kit

**Your mission:** find a real problem, build a working prototype with free tools, and ship it to GitHub in two hours. Then do it again at the real hackathon.

This repo is your training ground. You will:

1. **Learn by doing.** Six short activities in [`activities/`](activities) take you from "no idea" to a 60-second pitch.
2. **Train your own AI coach.** Every UMochi Squad agent is in [`coach/`](coach). Paste one into a Gemini Gem and it becomes your personal coach.
3. **Make your first pull request.** Submit your team's project on a branch, and Mochi Bot checks it for you.

> Made with ♥ by [UMochi Squad](https://www.instagram.com/umochi.squad/). Follow for the prompt pack, winning problem statements and the next workshop.

---

## Meet the UMochi Squad

| Agent | Step | What it does | Instructions |
|---|---|---|---|
| 🔵 Scout Mochi | 1 · Find | Turns news headlines into problems worth solving | [`coach/scout-mochi.md`](coach/scout-mochi.md) |
| 🟣 Coach Mochi | 2 · Sharpen | Asks "why" until your problem statement is sharp | [`coach/coach-mochi.md`](coach/coach-mochi.md) |
| 🟢 Builder Mochi | 3 · Build | Writes your Gemini Canvas prompt and helps fix bugs | [`coach/builder-mochi.md`](coach/builder-mochi.md) |
| 🩷 Pitch Mochi | 4 · Pitch | Scores your 60-second pitch like a judge | [`coach/pitch-mochi.md`](coach/pitch-mochi.md) |
| 🟡 Bot Mochi | 5 · Ship | Lives in this repo and checks your pull request | [`.github/workflows/mochi-bot.yml`](.github/workflows/mochi-bot.yml) |

## The gold-medal sentence

Every project here starts with one sentence and five blanks:

> **WHO** faces the problem of **WHAT** at **WHERE** during **WHEN** because **BECAUSE**.

> *Pak Ali, a durian farmer,* faces the problem of *losing fallen fruit to thieves* at *his orchard in Raub* during *the night harvest season* because *nobody can guard 5 acres at 3am.*

## Submit your project (your first pull request)

1. **Fork** this repo (top-right button).
2. In your fork, create a branch named `team/your-team-name`.
3. Copy [`submissions/_TEMPLATE/README.md`](submissions/_TEMPLATE/README.md) to `submissions/your-team-name/README.md` and fill it in.
4. **Commit**, then open a **pull request** back to this repo.
5. Mochi Bot comments within a minute with a checklist. Fix anything marked ❌ and push again.

**Only have a phone?** Use the [Idea Submission form](../../issues/new?template=idea.yml) instead. Mochi Bot checks that too.

See a finished example in [`submissions/example-durian-debuggers`](submissions/example-durian-debuggers/README.md).

## Activities

| # | Activity | Time | You leave with |
|---|---|---|---|
| 1 | [Problem hunt](activities/01-problem-hunt.md) | 10 min | 3 problems from real headlines |
| 2 | [Five blanks](activities/02-five-blanks.md) | 12 min | A 3-star problem statement |
| 3 | [Prompt to prototype](activities/03-prompt-to-prototype.md) | 20 min | A live link |
| 4 | [Your first pull request](activities/04-first-pull-request.md) | 10 min | A merged submission |
| 5 | [Pitch in 60](activities/05-pitch-in-60.md) | 10 min | A rehearsed pitch |
| 6 | [Build your own agent](activities/06-build-your-own-agent.md) | 10 min | Your own Gemini Gem coach |

## Using an AI assistant here?

If you open this repo in GitHub Codespaces with Copilot, or point any AI assistant at it, it reads [`AGENTS.md`](AGENTS.md). That file tells the AI to **teach you, not do it for you**: it asks questions, explains each step and lets you type the commands.

## Rules of the game

- AI can help you. The idea, the user and the decisions must be yours.
- Credit every tool and AI you used in your README.
- Be kind in pull request reviews. Everyone here is shipping their first project.
