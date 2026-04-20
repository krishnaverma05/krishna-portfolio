import { useState, useCallback } from "react";

const HF_API_URL = "https://verma-krishna-career-conversations.hf.space/api/predict";

/**
 * Hook for communicating with the HuggingFace Space chatbot API.
 * Manages conversation history and loading state.
 */
export function useChatAPI() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    const userMsg = { role: "user", content: text, id: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Build history as array of [user, assistant] pairs for Gradio API
      const history = [];
      const allMsgs = [...messages, userMsg];
      for (let i = 0; i < allMsgs.length; i++) {
        if (allMsgs[i].role === "user") {
          const nextAssistant = allMsgs[i + 1];
          history.push([
            allMsgs[i].content,
            nextAssistant?.role === "assistant" ? nextAssistant.content : "",
          ]);
        }
      }

      const response = await fetch(HF_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [text, history] }),
      });

      if (!response.ok) throw new Error("API request failed");

      const data = await response.json();
      const reply = data?.data?.[0] || "Sorry, I couldn't process that. Please try again.";

      const assistantMsg = { role: "assistant", content: reply, id: Date.now() + 1 };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Chat API error:", err);
      const errorMsg = {
        role: "assistant",
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        id: Date.now() + 1,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const clearMessages = useCallback(() => setMessages([]), []);

  return { messages, isLoading, sendMessage, clearMessages };
}
