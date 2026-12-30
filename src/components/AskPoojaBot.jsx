import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import {
  EXPERIENCE,
  NON_TECH,
  POOJA_CONTEXT,
  PROFILE,
  PROJECTS,
  QUICK_PROMPTS,
  SKILLS,
} from "../data/portfolioData";

const GROQ_MODELS = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

function cleanModelReply(text) {
  if (!text) return "";
  return text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

function getLocalFallback(question) {
  const q = question.toLowerCase();
  if (q.includes("researchmind")) {
    const p = PROJECTS[0];
    return `• ${p.title}: ${p.subtitle}\n• Tech Stack: ${p.tags.join(", ")}\n• Live Demo: ${p.liveUrl}`;
  }
  if (q.includes("springer") || q.includes("publication") || q.includes("facial")) {
    const p = PROJECTS[1];
    return `• ${p.title} (${p.badge}): ${p.subtitle}\n• Tech Stack: ${p.tags.join(", ")}\n• Paper: ${p.liveUrl}`;
  }
  if (q.includes("vettrion") || q.includes("manager") || q.includes("marketing") || q.includes("client") || q.includes("non-tech")) {
    return `• Currently working as ${NON_TECH.role} at ${NON_TECH.company}.\n• ${NON_TECH.summary}\n• Core non-tech strengths: LinkedIn brand management, digital marketing, client handling, and operations.`;
  }
  if (q.includes("experience") || q.includes("intern") || q.includes("amasqis")) {
    const exp = EXPERIENCE[0];
    return `• Currently ${NON_TECH.role} at ${NON_TECH.company} (handling LinkedIn marketing, client relations & operations).\n• Previously ${exp.role} at ${exp.org} (${exp.period}, ${exp.location}).\n• Pursuing ${PROFILE.degree} at ${PROFILE.university} (CGPA ${PROFILE.cgpa}).`;
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return SKILLS.slice(0, 4)
      .map((s) => `• ${s.title}: ${s.pills.join(", ")}`)
      .join("\n");
  }
  return `• Pooja Sahu is a ${PROFILE.degree} student at ${PROFILE.universityShort} (CGPA ${PROFILE.cgpa}) and former AI/ML Intern at Amasqis.ai.\n• Key projects include ResearchMind AI, a Springer-published Facial Expression Recognition model (84.40% accuracy), Pace Time Planner, and Smart Parking System.\n• Reach her directly at ${PROFILE.email}.`;
}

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

  async function callGroqDirect(apiKey, historyMessages) {
    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            max_tokens: 512,
            messages: historyMessages,
          }),
        });
        if (!res.ok) continue;
        const data = await res.json();
        const text = cleanModelReply(data.choices?.[0]?.message?.content);
        if (text) return text;
      } catch {
        // try next model
      }
    }
    return "";
  }

  async function sendMessage(presetText) {
    const userText = (presetText ?? input).trim();
    if (!userText || loading) return;

    setInput("");
    const nextMessages = [...messages, { role: "user", text: userText }];
    setMessages(nextMessages);
    setLoading(true);

    const apiHistory = [
      { role: "system", content: POOJA_CONTEXT },
      ...nextMessages.slice(-6).map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.text,
      })),
    ];

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      let reply = "";

      if (apiKey) {
        reply = await callGroqDirect(apiKey, apiHistory);
      }

      if (!reply) {
        try {
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: apiHistory }),
          });
          if (res.ok) {
            const data = await res.json();
            reply = cleanModelReply(data.choices?.[0]?.message?.content);
          }
        } catch {
          // fall through to local fallback
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: reply || getLocalFallback(userText),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: getLocalFallback(userText),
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
                  <span className="status-dot-sm" /> AI Portfolio Assistant · Online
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
