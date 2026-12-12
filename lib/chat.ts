import Anthropic from "@anthropic-ai/sdk";
import { systemPrompt } from "@/lib/systemPrompt";

// Shared by the website chat (app/api/chat) and the Telegram bot (app/api/telegram).

const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const FALLBACK_MODEL = process.env.ANTHROPIC_FALLBACK_MODEL || "claude-sonnet-5-5";
const MAX_TURNS = 20;
const MAX_CHARS = 800;

export type Msg = { role: "user" | "assistant"; content: string };

/** Keeps the last turns, trims long messages, and makes sure the list starts and ends with the visitor. */
export function cleanMessages(input: unknown): Msg[] | null {
  const messages = (Array.isArray(input) ? input : [])
    .filter(
      (m: Msg) =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
    )
    .slice(-MAX_TURNS)
    .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  return messages;
}

/**
 * Returns the assistant's full reply, or null if no answer could be made.
 * Haiku's safety filters sometimes stop a harmless reply partway (stop_reason "refusal"),
 * e.g. on clinic/health questions. Haiku 5.5 has no server-side fallback, so on a refusal
 * we ask a second model once. We wait for the full reply so a cut-off answer is never shown.
 */
export async function answer(messages: Msg[], extraInstructions = ""): Promise<string | null> {
  const client = new Anthropic();
  const system = extraInstructions ? `${systemPrompt}\n\n${extraInstructions}` : systemPrompt;
  const models = [MODEL, FALLBACK_MODEL].filter((m, i, all) => all.indexOf(m) === i);
  for (const model of models) {
    try {
      const response = await client.messages.create({ model, max_tokens: 2000, system, messages });
      if (response.stop_reason === "refusal") {
        console.warn("chat refusal", model, response.stop_details?.category ?? null);
        continue;
      }
      const text = response.content
        .flatMap((b) => (b.type === "text" ? [b.text] : []))
        .join("")
        .trim();
      if (text) return text;
    } catch (err) {
      console.error("chat error", model, err);
    }
  }
  return null;
}
