# 🧠 UMochi Squad skills: train your own AI coach

A **skill** is a set of instructions that gives an AI one clear job. Each folder here holds one UMochi Squad agent as a `SKILL.md` file. Install it and your AI behaves exactly like that agent in the CodeVerse app.

| Skill | Agent | Job | Try saying |
|---|---|---|---|
| [`scout-mochi`](scout-mochi/SKILL.md) | 🔵 Scout Mochi | Headline → problem | "Here's a headline: … Who is hurting?" |
| [`coach-mochi`](coach-mochi/SKILL.md) | 🟣 Coach Mochi | Sharpen the five blanks | "Check my problem statement: …" |
| [`builder-mochi`](builder-mochi/SKILL.md) | 🟢 Builder Mochi | MVP + build prompt + bug fixes | "Write my AI Studio prompt for: …" |
| [`pitch-mochi`](pitch-mochi/SKILL.md) | 🩷 Pitch Mochi | Score a 60-second pitch | "Score my pitch: …" |

```mermaid
flowchart LR
  A["📄 SKILL.md<br/>(one clear job + rules)"] --> B{"Where do you<br/>want your coach?"}
  B --> C["✨ Gemini app<br/>More → Skills"]
  B --> D["🧪 Google AI Studio<br/>System instructions"]
  B --> E["💻 Coding agents<br/>Claude Code · Gemini CLI · Copilot"]
  C --> F["🤖 Your own<br/>Coach Mochi"]
  D --> F
  E --> F
```

---

## Way 1 · Gemini app (easiest, works on a phone)

| Step | Where to tap | What to do |
|:---:|---|---|
| 1 | [gemini.google.com](https://gemini.google.com) | Sign in with your **personal @gmail.com** account. School accounts may block Skills. |
| 2 | Left menu → **More** → **Skills** | Opens your skill list. |
| 3 | **Create** → **Create manually** | Opens a blank skill. |
| 4 | **Name** box | Type `Coach Mochi`. |
| 5 | **Instructions** box | Open [`coach-mochi/SKILL.md`](coach-mochi/SKILL.md) and copy everything **under the second `---` line**. Paste it here. |
| 6 | **Create** | Saved. Start chatting: *"Coach, check my problem statement: …"* |

> ✅ **You know it worked when** Coach Mochi answers with a ⭐ rating and asks *you* a question instead of writing the answer for you.

## Way 2 · Google AI Studio (see how AI is configured)

| Step | Where to click | What to do |
|:---:|---|---|
| 1 | [aistudio.google.com](https://aistudio.google.com) | Sign in. Open a new **Chat** prompt. |
| 2 | Right-hand panel → **System instructions** | Paste the skill text (everything under the second `---`). |
| 3 | Chat box at the bottom | Send *"Check my problem statement: …"*. |
| 4 | Change one rule, send again | Compare the replies. This is how developers test AI agents. |

## Way 3 · AI coding agents (for the curious)

Tools like Claude Code, Gemini CLI and GitHub Copilot can read `SKILL.md` files directly. Open this repo in a [Codespace](../github-academy/level-5-codespaces-copilot.md) and ask the agent to *"use the coach-mochi skill"*.

---

## 🎮 Remix challenge (10 min)

Change **one rule** in your copy, then test it with the same problem statement:

- 🇲🇾 Make Coach Mochi reply only in Bahasa Melayu.
- 🧑‍🏫 Turn it into a strict SPM examiner that grades with keywords.
- 📚 Give it a new job: a revision buddy for your weakest subject.

**What you just learned:** an AI agent = one clear job + clear rules + examples + a way to say "I don't know". This is how UMochi Squad builds AI agents for companies, just at a bigger size.

Share your remix with **#CodeVerse** and tag [@umochi.squad](https://www.instagram.com/umochi.squad/).
