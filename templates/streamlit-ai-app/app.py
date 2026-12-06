import os
from dotenv import load_dotenv
import httpx
import streamlit as st

load_dotenv()

st.set_page_config(page_title="Hackathon AI Demo", page_icon="⚡", layout="centered")
st.title("⚡ Hackathon AI Demo")
st.caption("Minimal pure-Python AI starter — swap in your prompt & workflow.")

with st.sidebar:
    st.header("Configuration")
    base_url = st.text_input("Base URL", value=os.getenv("LLM_BASE_URL", "https://api.groq.com/openai/v1"))
    model = st.text_input("Model", value=os.getenv("LLM_MODEL", "llama-3.1-8b-instant"))
    api_key = st.text_input("API Key", value=os.getenv("LLM_API_KEY", ""), type="password")
    system_prompt = st.text_area(
        "System Prompt",
        value="You are a helpful hackathon assistant. Keep answers crisp and actionable.",
    )

if "messages" not in st.session_state:
    st.session_state.messages = []

for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

if prompt := st.chat_input("Ask or test your workflow..."):
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        if not base_url or not model:
            st.error("Please set Base URL and Model in the sidebar.")
        else:
            headers = {"Content-Type": "application/json"}
            if api_key:
                headers["Authorization"] = f"Bearer {api_key}"

            payload = {
                "model": model,
                "messages": [{"role": "system", "content": system_prompt}, *st.session_state.messages],
                "temperature": 0.7,
            }

            with st.spinner("Thinking..."):
                try:
                    response = httpx.post(
                        f"{base_url.rstrip('/')}/chat/completions",
                        headers=headers,
                        json=payload,
                        timeout=30.0,
                    )
                    response.raise_for_status()
                    reply = response.json()["choices"][0]["message"]["content"]
                    st.markdown(reply)
                    st.session_state.messages.append({"role": "assistant", "content": reply})
                except Exception as exc:
                    st.error(f"Request failed: {exc}")
