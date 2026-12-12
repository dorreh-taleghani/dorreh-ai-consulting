import { answer, cleanMessages } from "@/lib/chat";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    // The page shows its own message, in its language
    return new Response("ANTHROPIC_API_KEY is not set", { status: 503 });
  }

  let messages;
  try {
    messages = cleanMessages((await req.json())?.messages);
  } catch {
    messages = null;
  }
  if (!messages) return new Response("Bad request", { status: 400 });

  const text = await answer(messages);
  // On null the page shows its own error message, in its language
  if (!text) return new Response("No answer", { status: 502 });
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
