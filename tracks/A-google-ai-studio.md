# 🧪 Track A · Google AI Studio (Build mode)

**Time:** 20 minutes · **You need:** a personal Google account, age 18+ · **You finish with:** a live app link

```mermaid
flowchart LR
  T["1 · THINK<br/>Powerful prompt"] --> B["2 · BUILD<br/>ai.studio/build"] --> P["3 · PUBLISH<br/>Share link"]
```

## The screen map

![Google AI Studio Build mode: numbered parts of the screen](../assets/ai-studio-map.svg)

| # | Part | What it's for |
|:---:|---|---|
| 1 | **Prompt box** | Talk to Gemini: describe the app, then ask for changes one at a time. |
| 2 | **Preview** | Your live app. Click everything here to test it. |
| 3 | **Code** | The real files (React, CSS, TypeScript). Peek to see the "bricks" of your house. |
| 4 | **Toolbar** | ✨ smart suggestions, 🎤 voice, 📎 upload a sketch, ✏️ **Annotate**: draw on the app to show what to change. |
| 5 | **Share / Publish** | Share a link to your app, or publish it online. |

## Step 1 · THINK (3 min)

1. In the CodeVerse app, open **Builder Mochi**. Choose your 3 MVP features.
2. Press **Copy prompt**. It already has the Powerful Prompt layers ([see the table](README.md#before-you-start-the-powerful-prompt)).
3. Start the prompt with: `Build a React web app that works well on a phone.`

## Step 2 · BUILD (12 min)

| # | Where | Do this | ✅ You should see |
|:---:|---|---|---|
| 1 | [ai.studio/build](https://ai.studio/build) | Sign in with your personal Google account. | "Build your ideas with Gemini" |
| 2 | Prompt box **①** | Paste Builder Mochi's prompt. Press **Enter**. | Gemini lists the files it is writing |
| 3 | Wait 1–2 min | Don't type yet. Let it finish. | Your app appears in **Preview ②** |
| 4 | Preview **②** | Click every button. Write down anything broken. | — |
| 5 | Prompt box **①** | Ask for **one** change at a time: *"Make the buttons bigger"*. | The preview updates |
| 6 | Toolbar **④** → ✏️ Annotate | Circle a part of your app and type what to change. | Gemini edits just that part |
| 7 | Code **③** | Open one file and find your app's title text. | You've seen real code 🎉 |

> 🐞 **Something broke?** Paste the error into Builder Mochi's **bug fixer**. It writes a fix prompt: *what you did, what you expected, what happened instead*.

## Step 3 · PUBLISH (5 min)

| # | Where | Do this | ✅ You should see |
|:---:|---|---|---|
| 1 | **Share ⑤** | Create a share link. Open it in an incognito window to check strangers can see it. | Your app in a new tab |
| 2 | **Publish ⑤** (optional) | Publish to Google Cloud Run. The free **Starter tier** lets you publish up to 2 apps with no billing account. | A link ending in `.run.app` |
| 3 | CodeVerse app → Builder Mochi | Paste the link into **Got your app link?** | Bot Mochi can now fill your README |

**Then:** run the [Peer Stress Test](README.md#after-you-build-peer-stress-test-3-min) and submit with [GitHub Academy Level 2](../github-academy/level-2-branch-pr.md).

---

## Bonus · Run a UMochi skill in AI Studio (5 min)

AI Studio is also where developers test AI agents. Try it with any [skill](../skills/README.md):

| # | Where | Do this |
|:---:|---|---|
| 1 | [aistudio.google.com](https://aistudio.google.com) → **Chat** | Start a new chat prompt. |
| 2 | Right panel → **System instructions** | Paste [`coach-mochi/SKILL.md`](../skills/coach-mochi/SKILL.md) (everything under the second `---`). |
| 3 | Chat box | *"Check my problem statement: …"* |
| 4 | **Temperature** slider | Move it from 1 down to 0.2 and ask again. Lower = more predictable answers. |

## Level up after the bootcamp

- **Add AI inside your app:** ask *"Let users upload a photo and use Gemini to describe it"*. AI Studio wires up the Gemini API for you.
- **Save to GitHub:** use AI Studio's code export to put the project in a repo ([GitHub Academy Level 4](../github-academy/level-4-pages.md)).
- **Read more:** the community [Build with AI handbook](https://g.dev/ai/build) has 15-minute blueprints and recipes.

> 🔒 Never paste an API key into your prompt, your code or GitHub.
