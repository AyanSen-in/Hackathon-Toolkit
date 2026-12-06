import os
import time
from dotenv import load_dotenv
import httpx

load_dotenv()

TELEGRAM_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
LLM_BASE_URL = os.getenv("LLM_BASE_URL", "").rstrip("/")
LLM_API_KEY = os.getenv("LLM_API_KEY", "").strip()
LLM_MODEL = os.getenv("LLM_MODEL", "").strip()


def telegram_url(method: str) -> str:
    return f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/{method}"


def send_message(client: httpx.Client, chat_id: int, text: str) -> None:
    client.post(
        telegram_url("sendMessage"),
        json={"chat_id": chat_id, "text": text[:4096]},
        timeout=15.0,
    )


def generate_reply(client: httpx.Client, user_text: str) -> str:
    """Use configured OpenAI-compatible LLM, or echo cleanly if no key is set."""
    if not (LLM_BASE_URL and LLM_API_KEY and LLM_MODEL):
        return f"Echo (set LLM_API_KEY in .env for AI replies): {user_text}"

    response = client.post(
        f"{LLM_BASE_URL}/chat/completions",
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {LLM_API_KEY}",
        },
        json={
            "model": LLM_MODEL,
            "messages": [
                {"role": "system", "content": "You are a concise Telegram hackathon bot."},
                {"role": "user", "content": user_text},
            ],
            "temperature": 0.7,
        },
        timeout=30.0,
    )
    response.raise_for_status()
    return response.json()["choices"][0]["message"]["content"]


def handle_message(client: httpx.Client, message: dict) -> None:
    chat_id = message["chat"]["id"]
    text = (message.get("text") or "").strip()
    if not text:
        return

    if text == "/start":
        send_message(client, chat_id, "Welcome! Send me any message and I will respond.")
        return
    if text == "/help":
        send_message(client, chat_id, "Commands:\n/start - Start bot\n/help - Show help\nOr send any text.")
        return

    try:
        reply = generate_reply(client, text)
    except Exception as exc:
        reply = f"Error generating reply: {exc}"
    send_message(client, chat_id, reply)


def run_polling() -> None:
    if not TELEGRAM_TOKEN or TELEGRAM_TOKEN == "your_botfather_token_here":
        raise SystemExit("Set TELEGRAM_BOT_TOKEN in .env before running bot.py.")

    print("Telegram bot is running (long polling). Press Ctrl+C to stop.")
    offset = 0
    with httpx.Client() as client:
        while True:
            try:
                res = client.get(
                    telegram_url("getUpdates"),
                    params={"offset": offset, "timeout": 25},
                    timeout=35.0,
                )
                res.raise_for_status()
                for update in res.json().get("result", []):
                    offset = update["update_id"] + 1
                    if "message" in update:
                        handle_message(client, update["message"])
            except KeyboardInterrupt:
                print("\nStopping bot.")
                break
            except Exception as exc:
                print(f"Polling error: {exc}")
                time.sleep(3)


if __name__ == "__main__":
    run_polling()
