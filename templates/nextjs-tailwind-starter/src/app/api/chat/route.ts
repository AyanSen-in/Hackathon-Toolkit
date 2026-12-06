import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = (await req.json()) as { prompt?: string };
    if (!prompt || !prompt.trim()) {
      return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
    }

    const baseUrl = (process.env.LLM_BASE_URL || "").replace(/\/+$/, "");
    const apiKey = process.env.LLM_API_KEY || "";
    const model = process.env.LLM_MODEL || "";

    if (!baseUrl || !model) {
      return NextResponse.json(
        { error: "Server missing LLM_BASE_URL or LLM_MODEL." },
        { status: 500 }
      );
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are a concise hackathon assistant." },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!upstream.ok) {
      const errorText = await upstream.text();
      return NextResponse.json(
        { error: `Upstream error (${upstream.status}): ${errorText}` },
        { status: 502 }
      );
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ reply, model });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unexpected server error" },
      { status: 500 }
    );
  }
}
