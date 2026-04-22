import { useState, useCallback } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export function useChatAPI() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);  // Gradio format: [[user, bot], ...]
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (userText) => {
    if (!userText.trim() || loading) return;

    // Optimistically add user message to UI
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history }),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      const reply = data.reply || "I didn't get a response. Try again.";

      // Add bot reply to UI
      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
      // Update Gradio-format history for context
      setHistory((prev) => [...prev, [userText, reply]]);
    } catch (err) {
      setError("Connection issue. Make sure the backend is running.");
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "I'm having trouble connecting right now. You can also chat with me directly on HuggingFace ↗",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [history, loading]);

  return { messages, loading, error, sendMessage };
}
