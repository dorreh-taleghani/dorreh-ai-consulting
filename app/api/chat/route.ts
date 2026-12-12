import Anthropic from "@anthropic-ai/sdk";
import { systemPrompt } from "@/lib/systemPrompt";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const FALLBACK_MODEL = process.env.ANTHROPIC_FALLBACK_MODEL || "claude-sonnet-5-5";
const MAX_TURNS = 20;
const MAX_CHARS = 800;

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    // The page shows its own message, in its language
    return new Response("ANTHROPIC_API_KEY is not set", { status: 503 });
  }

  let messages: Msg[];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter(
        (m: Msg) =>
          (m?.role === "user" || m?.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .slice(-MAX_TURNS)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("Bad request", { status: 400 });
  }

  const client = new Anthropic();

  // Haiku's safety filters sometimes stop a harmless reply partway (stop_reason "refusal"),
  // e.g. on clinic/health questions. Haiku 5.5 has no server-side fallback, so on a refusal
  // we ask a second model once. We wait for the full reply so a cut-off answer is never shown.
  const models = [MODEL, FALLBACK_MODEL].filter((m, i, all) => all.indexOf(m) === i);
  for (const model of models) {
    try {
      const response = await client.messages.create({
        model,
        max_tokens: 2000,
        system: systemPrompt,
        messages,
      });
      if (response.stop_reason === "refusal") {
        console.warn("chat refusal", model, response.stop_details?.category ?? null);
        continue;
      }
      const text = response.content
        .flatMap((b) => (b.type === "text" ? [b.text] : []))
        .join("")
        .trim();
      if (!text) continue;
      return new Response(text, {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    } catch (err) {
      console.error("chat error", model, err);
    }
  }
  // The page shows its own error message, in its language
  return new Response("No answer", { status: 502 });
}
