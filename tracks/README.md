# 🛠️ Two ways to build your prototype

You have **20 minutes** and **zero coding experience**. Pick one track. Both are free and both end with a link judges can open on their phones.

| | 🧪 Track A · Google AI Studio | 🌐 Track B · Gemini Canvas + Google Sites |
|---|---|---|
| **Best for** | Apps with AI inside (scan a photo, chat, voice) | Quizzes, calculators, trackers, simulators |
| **Open** | [ai.studio/build](https://ai.studio/build) | [gemini.google.com](https://gemini.google.com) |
| **You get** | A React app with live preview, code view and one-click publish | One HTML file, exported into a Google Site |
| **Link looks like** | `….run.app` or an AI Studio share link | `sites.google.com/view/your-team` |
| **Age** | 18 and above (Google's terms for AI Studio) | 13 and above with a personal Google account |
| **Guide** | [A · Google AI Studio →](A-google-ai-studio.md) | [B · Gemini Canvas + Sites →](B-gemini-canvas-sites.md) |

```mermaid
flowchart TD
  Q{"Does your app need AI<br/>inside it? (photo, chat, voice)"} -->|"Yes, and I'm 18+"| A["🧪 Track A<br/>Google AI Studio"]
  Q -->|"No, or I'm under 18"| B["🌐 Track B<br/>Gemini Canvas + Sites"]
  A --> T["✅ Peer stress test"]
  B --> T
  T --> G["🔀 Submit on GitHub<br/>(GitHub Academy Level 2)"]
```

## Before you start: the Powerful Prompt

Both tracks start with the same thing: a prompt with layers. **Builder Mochi** in the CodeVerse app writes this for you from your problem statement.

| ❌ Lazy prompt | ✅ Powerful prompt |
|---|---|
| *Help me build an app to track my water intake.* | **[Role]** You're an app builder who cares about good user experience. **[Goal]** Build a web app that reminds Form 4 students to drink water during school. **[Context]** They have 10-minute breaks and phones are allowed only at recess. **[Features]** 1. one-tap log 2. daily goal ring 3. class leaderboard. **[AI?]** No AI needed. **[Vibe]** Cute pastel style with big buttons. |

| Layer | Ask yourself | From your problem statement |
|---|---|---|
| 🎭 Role | Who should the AI act as? | "an app builder who cares about UX" |
| 🎯 Goal | What must the app do? | WHAT + 3 MVP features |
| 🧭 Context | Who uses it, where, when? | WHO + WHERE + WHEN |
| 🤖 AI? | Does the app need AI inside? | Photo, chat or voice → Track A |
| 🎨 Vibe | How should it look and feel? | "cute pastel, big buttons, works on phone" |
| 🖼️ Visual (optional) | Can you attach a sketch? | Photo of your paper wireframe |

## After you build: Peer Stress Test (3 min)

Swap phones with another team and try to break their app:

- [ ] Every button does something, and there is a way to reset or start again
- [ ] The facts and numbers are correct (AI makes mistakes: check them!)
- [ ] It looks clean on a phone, with no cut-off text
- [ ] A stranger understands it in 10 seconds without help

Fix what broke with Builder Mochi's **bug fixer**, then submit.
