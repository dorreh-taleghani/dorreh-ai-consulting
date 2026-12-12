"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

type ChatText = {
  welcome: string; suggestions: string[]; name: string; status: string; placeholder: string;
  send: string; note: string; open: string; close: string; error: string; notReady: string;
};

export default function ChatWidget({ t }: { t: ChatText }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [msgs, busy]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (res.status === 503) {
        setMsgs([...next, { role: "assistant", content: t.notReady }]);
        return;
      }
      if (!res.ok || !res.body) throw new Error(await res.text());
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs([...next, { role: "assistant", content: acc }]);
      }
    } catch {
      setMsgs([
        ...next,
        { role: "assistant", content: t.error },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <div className="chat-panel" role="dialog" aria-label={t.name}>
          <div className="chat-head">
            <span className="logo" style={{ width: 34, height: 34, fontSize: 17 }}>D</span>
            <div>
              <strong>{t.name}</strong>
              <small>{t.status}</small>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)} aria-label={t.close}>×</button>
          </div>
          <div className="chat-body" ref={bodyRef}>
            <div className="msg bot">{t.welcome}</div>
            {msgs.length === 0 && (
              <div className="suggest">
                {t.suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`msg ${m.role === "user" ? "user" : "bot"}`}>
                {m.content || (busy ? <span className="typing"><i /><i /><i /></span> : "")}
              </div>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              maxLength={800}
              aria-label={t.placeholder}
            />
            <button type="submit" disabled={busy || !input.trim()}>{t.send}</button>
          </form>
          <p className="chat-note">{t.note}</p>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
        </svg>
        {open ? t.close : t.open}
      </button>
    </>
  );
}
