# 🌐 Level 4 · GitHub Pages: put your app online for free (10 min)

**Goal:** turn an HTML file into a real website at `https://YOUR-USERNAME.github.io/my-app/`.

Works great with **Track B** (Gemini Canvas makes one HTML file) and with code exported from **Track A** (Google AI Studio).

```mermaid
flowchart LR
  A["✨ Gemini Canvas<br/>or AI Studio"] -->|"Download or copy code"| B["📁 GitHub repo<br/>index.html"]
  B -->|"Settings → Pages"| C["🌐 username.github.io/my-app"]
```

| # | Where | Do this | ✅ Check |
|:---:|---|---|---|
| 1 | Gemini Canvas | Click **Code**, then copy all of it. Or download the file. | You have the HTML on your clipboard |
| 2 | GitHub **+** → **New repository** | Name it `my-app`. Set it to **Public**. | Empty repo page |
| 3 | **Add file → Create new file** | Name it **`index.html`** (exactly). Paste. Commit. | `index.html` is in the file list |
| 4 | **Settings → Pages** | Source: **Deploy from a branch**. Branch: `main`, folder `/ (root)`. Click **Save**. | "Your site is being built" |
| 5 | Wait 1–2 minutes, refresh | The link appears at the top of the Pages settings. | Your app opens on your phone 🎉 |

### From Google AI Studio

AI Studio builds React apps with several files. Use the code export option in AI Studio (save to GitHub, or download the ZIP), then upload all the files to your repo. For a quick share, AI Studio's own **Publish** button is easier: see [Track A](../tracks/A-google-ai-studio.md).

**Never upload API keys or passwords.** Anyone can read a public repo.

**Next:** [Level 5 · Codespaces and Copilot →](level-5-codespaces-copilot.md)
