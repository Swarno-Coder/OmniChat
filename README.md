
<h1 align="center">OmniChat</h1>
<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
  <img src="https://img.shields.io/badge/platform-web-lightgrey.svg" alt="Platform">
  <img src="https://img.shields.io/badge/made%20with-Puter.js-blueviolet.svg" alt="Puter.js">
</p>
> A premium, zero-config AI chat client with access to **60+ models** — GPT-5, Claude, Grok, and more — powered by [Puter.js](https://puter.com). No API keys. No backend. Just open and chat.

<p align="center">
  <em>Glassmorphic UI · Conversation Memory · Local History · Export to Markdown</em>
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔑 **Zero Configuration** | No API keys, no `.env` files — Puter.js handles all authentication |
| 🤖 **60+ AI Models** | GPT-5/4, o1/o3/o4, Grok 4, Claude Opus/Sonnet, Kimi K2 |
| 🧠 **Conversation Memory** | Full context sent with every message for coherent multi-turn conversations |
| 💾 **Persistent History** | All chats saved in browser `localStorage` — no server, no database |
| 📤 **Export Chats** | One-click export of any conversation to Markdown |
| 🎨 **Premium UI** | Glassmorphism, smooth animations, dark theme, responsive layout |
| ⌨️ **Keyboard Shortcuts** | `Ctrl+Shift+N` new chat · `Ctrl+B` toggle sidebar · `Enter` send |
| 🔍 **Chat Search** | Instantly filter through your conversation history |

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.x** (for the local static file server)
- A modern web browser (Chrome, Edge, Firefox, etc.)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Swarno-Coder/OmniChat.git
cd OmniChat

# Start the server (Windows)
omni.bat

# Stop the server
omni-stop.bat
```

The app opens automatically at **[http://localhost:8000](http://localhost:8000)**.

### Run from Anywhere (Windows)

Add the project directory to your system **PATH**:

```
Settings → System → About → Advanced system settings → Environment Variables → Path → Edit → New
```

Then from any terminal:

```bash
omni        # Start OmniChat
omni-stop   # Stop OmniChat
```

### Manual Start (Cross-Platform)

```bash
# macOS / Linux
cd /path/to/OmniChat
python3 -m http.server 8000

# Windows
cd D:\codes\puter_js_app
python -m http.server 8000
```

Open **http://localhost:8000** in your browser.

---

## 🗂️ Project Structure

```
OmniChat/
├── index.html          # Main application entry point
├── style.css           # Complete styling — glassmorphism, animations, responsive
├── app.js              # Core logic — chat engine, Puter.js integration, markdown renderer
├── omni.bat            # Windows start script
├── omni-stop.bat       # Windows stop script
├── README.md
├── LICENSE
└── .gitignore
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **AI Backend** | [Puter.js SDK](https://docs.puter.com) — cloud AI with zero config |
| **Frontend** | Vanilla HTML5, CSS3, ES6+ JavaScript |
| **Typography** | [Inter](https://rsms.me/inter/), [Outfit](https://fonts.google.com/specimen/Outfit), [JetBrains Mono](https://www.jetbrains.com/lp/mono/) |
| **Server** | Python `http.server` (development only) |
| **Storage** | Browser `localStorage` |

---

## 🤖 Supported Models

<details>
<summary><strong>Click to expand full model list</strong></summary>

| Provider | Models |
|----------|--------|
| **OpenAI GPT-5.x** | GPT-5.2, GPT-5.2 Chat, GPT-5.2 Pro, GPT-5.1, GPT-5.1 Chat, GPT-5.1 Codex |
| **OpenAI GPT-5** | GPT-5, GPT-5 Mini, GPT-5 Nano |
| **OpenAI GPT-4** | GPT-4.1, GPT-4.1 Mini, GPT-4.1 Nano, GPT-4.5 Preview, GPT-4o, GPT-4o Mini |
| **OpenAI Reasoning** | o1, o1 Mini, o1 Pro, o3, o3 Mini, o4 Mini |
| **xAI** | Grok 4, Grok 4.1 Fast, Grok 3, Grok 3 Fast, Grok 3 Mini, Grok 2 |
| **Anthropic** | Claude Opus 4.6/4.5/4.1/4, Claude Sonnet 4.5/4, Claude Haiku 4.5 |
| **Moonshot** | Kimi K2, Kimi K2.5, Kimi K2 Thinking |

</details>

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in input |
| `Ctrl + Shift + N` | New chat |
| `Ctrl + B` | Toggle sidebar |
| `Escape` | Close dialogs |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ using <a href="https://puter.com">Puter.js</a>
</p>
