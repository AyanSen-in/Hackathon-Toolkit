# Telegram Bot Starter (AI-Ready)

Minimal, dependency-light **Telegram Bot** in Python with `/start`, `/help`, and optional AI-powered chat replies (using Groq, OpenRouter, Gemini OpenAI endpoint, or local Ollama).

## Quick Start

1. Create a bot token via [@BotFather](https://t.me/BotFather) on Telegram.
2. Set up and run:

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Add TELEGRAM_BOT_TOKEN (and optionally LLM_API_KEY) to .env
python bot.py
```

3. Open your bot in Telegram and send `/start` or any message.
