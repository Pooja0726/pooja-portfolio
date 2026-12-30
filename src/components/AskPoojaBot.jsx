import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { POOJA_CONTEXT, QUICK_PROMPTS } from "../data/portfolioData";

export default function AskPoojaBot({ open, setOpen }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Pooja's AI portfolio assistant. Ask me about her AI/ML projects, Springer publication, internship, or tech stack.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  async function sendMessage(presetText) {
    const userText = (presetText ?? input).trim();
    if (!userText || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      let reply = "";

      if (apiKey) {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: POOJA_CONTEXT },
              { role: "user", content: userText },
            ],
          }),
        });
        const data = await res.json();
        reply = data.choices?.[0]?.message?.content || "";
      } else {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [
              { role: "system", content: POOJA_CONTEXT },
              { role: "user", content: userText },
            ],
          }),
        });
        const data = await res.json();
        reply = data.choices?.[0]?.message?.content || "";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            reply ||
            "I couldn't reach the AI service right now, but you can reach Pooja directly at sahupooja43890@gmail.com!",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong connecting to the AI service. Feel free to email Pooja directly at sahupooja43890@gmail.com!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          className="fab-chat"
          onClick={() => setOpen(true)}
          aria-label="Open Ask Pooja AI Assistant"
        >
          <span className="fab-ping" />
          <Sparkles size={18} />
          <span>Ask Pooja AI</span>
        </button>
      )}

      {open && (
        <div className="ask-window" role="dialog" aria-label="Ask Pooja AI Assistant">
          <div className="ask-header">
            <div className="ask-header-info">
              <div className="ask-avatar">
                <Bot size={18} />
              </div>
              <div>
                <div className="ask-title">Ask Pooja AI</div>
                <div className="ask-subtitle">
                  <span className="status-dot-sm" /> Powered by LLaMA · Online
                </div>
              </div>
            </div>
            <button
              className="ask-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          <div className="ask-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ask-msg ${m.role}`}>
                <div className="ask-msg-bubble">{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="ask-msg assistant">
                <div className="ask-msg-bubble typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="ask-prompts">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                className="ask-prompt-chip"
                onClick={() => sendMessage(q)}
                disabled={loading}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="ask-input-row">
            <input
              className="ask-input"
              placeholder="Ask about projects, skills, research..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              className="ask-send"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
