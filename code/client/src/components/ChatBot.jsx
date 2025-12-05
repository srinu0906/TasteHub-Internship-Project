import React, { useState } from "react";
import axios from "axios";
import "../styles/Chatbot.css";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth(); // ✅ Get logged-in user
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hey "+user?.userName+"👋 I'm TasteBot! Ask me for categories like 'biriyani', 'meals', 'veg', or about restaurants. I can even add/remove items from your cart 🍽️",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

 
  const userId = user?._id;

  const N8N_URL = "https://vakada2004.app.n8n.cloud/webhook/tastebot";

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    try {
      setLoading(true);
      const res = await axios.post(N8N_URL, {
        userId,
        message: input,
      });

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

  // ✅ Show nothing if user not logged in
  if (!user) return null;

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
