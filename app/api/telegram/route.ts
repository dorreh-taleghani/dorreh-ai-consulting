import { answer, type Msg } from "@/lib/chat";
import { content, site } from "@/lib/site";

// Telegram bot: Telegram sends every message here (a "webhook"), we answer with the same assistant
// as the website. Setup steps are in README.md.

export const runtime = "nodejs";
export const maxDuration = 30;

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;

const TELEGRAM_NOTE = `## Channel
You are chatting on Telegram, not on the website. When you point to the contact section, give the website link and the email ${site.email}. In Persian replies the website link is exactly ${site.url}/fa?from=telegram#contact (the Persian page); in English replies it is exactly ${site.url}/?from=telegram#contact. Copy the link exactly as written.`;

type TgMessage = {
  message_id: number;
  chat: { id: number; type: string };
  from?: { language_code?: string; is_bot?: boolean };
  text?: string;
  reply_to_message?: { text?: string; from?: { is_bot?: boolean } };
};

async function tg(method: string, body: Record<string, unknown>) {
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) console.error("telegram", method, res.status, await res.text());
}

export async function POST(req: Request) {
  if (!TOKEN || !SECRET) return new Response("Telegram is not set up", { status: 503 });
  // Only Telegram knows the secret we gave it when setting the webhook
  if (req.headers.get("x-telegram-bot-api-secret-token") !== SECRET) {
    return new Response("Forbidden", { status: 403 });
  }

  const update = await req.json().catch(() => null);
  const msg: TgMessage | undefined = update?.message;
  // Answer only private chats with text; always reply 200 so Telegram does not resend the update
  if (!msg || msg.chat.type !== "private" || !msg.text || msg.from?.is_bot) return new Response("ok");

  const t = msg.from?.language_code?.startsWith("fa") ? content.fa : content.en;
  const reply = (text: string) =>
    tg("sendMessage", { chat_id: msg.chat.id, text, reply_parameters: { message_id: msg.message_id } });

  if (msg.text.startsWith("/start") || msg.text.startsWith("/help")) {
    await tg("sendMessage", { chat_id: msg.chat.id, text: `${t.chat.welcome}\n\n${t.chat.note}` });
    return new Response("ok");
  }

  await tg("sendChatAction", { chat_id: msg.chat.id, action: "typing" });

  // The bot keeps no chat history. If the visitor replies to one of the bot's answers,
  // that answer is sent along so the follow-up question makes sense.
  const messages: Msg[] = [];
  const previous = msg.reply_to_message;
  if (previous?.from?.is_bot && previous.text) {
    messages.push({ role: "user", content: "(earlier question)" }, { role: "assistant", content: previous.text.slice(0, 2000) });
  }
  messages.push({ role: "user", content: msg.text.slice(0, 800) });

  const text = await answer(messages, TELEGRAM_NOTE);
  await reply(text ?? t.chat.error);
  return new Response("ok");
}
