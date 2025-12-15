import { useState, useEffect } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble.jsx";

export default function ChatPanel({ initialReview }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi, I am Fee — your SESMag buddy! Upload a PDF on the left, and I will review it from my SESMag perspective and chat with you about it."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // NEW — When a PDF review is available from App.jsx,
  // insert it into the chat automatically
  useEffect(() => {
    if (initialReview && initialReview.trim()) {
      setMessages((prev) => [
        prev[0], // keep initial greeting
        {
          role: "assistant",
          content: initialReview
        }
      ]);
    }
  }, [initialReview]);

  async function handleSend(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:4000/api/chat", {
        messages: [...messages, userMessage]
      });

      const replyText = res.data.reply ?? "Fee is thinking, but something went wrong.";
      const feeMessage = { role: "assistant", content: replyText };

      setMessages((prev) => [...prev, feeMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hmm, I could not reach my AI brain right now. Check that the backend server is running on port 4000."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-lilac scrollbar-track-lavender-soft">
        {messages.map((m, idx) => (
          <MessageBubble key={idx} role={m.role} content={m.content} />
        ))}
      </div>

      <form onSubmit={handleSend} className="mt-4 flex gap-2 items-end">
        <textarea
          className="flex-1 rounded-2xl border border-lilac/70 bg-white/80 px-3 py-2 text-sm
                     focus:outline-none focus:ring-2 focus:ring-lilac-deep/70 resize-none min-h-[60px]"
          placeholder="Ask Fee a follow-up question about your PDF, SESMag, or the review..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center justify-center rounded-2xl bg-lilac-deep text-white
                     text-sm font-semibold px-4 py-2 shadow-soft hover:scale-[1.02]
                     transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
