import React, { useState } from "react";
import axios from "axios";
import "../styles/Chatbot.css";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hey 👋 I'm TasteBot! Ask me for categories like 'biriyani', 'meals', 'veg', or about restaurants. I can even add/remove items from your cart 🍽️",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useAuth(); // ✅ Get logged-in user
  const userId = user?._id || "12345"; // fallback if not logged in

  // ✅ Your n8n webhook URL (production)
  const N8N_URL = "https://srinu2407.app.n8n.cloud/webhook/tastebot";

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      setLoading(true);

      // Send message + user info to n8n AI workflow
      const res = await axios.post(N8N_URL, {
        userId:userId,
        message: input,
      });

      console.log("TasteBot Response:", res);
      const botReply =
        res.data?.data ||
        res.data?.response ||
        "Hmm 🤔 I couldn't get that from TasteBot.";

      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    } catch (err) {
      console.error("TasteBot Error:", err);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "⚠️ I ran into a problem contacting TasteBot." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>
        💬
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">TasteBot</div>

          <div className="chatbot-body">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.from}`}>
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            ))}
            {loading && <div className="msg bot">⌛ Thinking...</div>}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>➤</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
