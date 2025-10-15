import React, { useState } from "react";
import "../styles/Chatbot.css";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hey 👋 I'm TasteBot! Ask me for categories like 'breakfast', 'meals', 'biriyani', 'veg', or 'non-veg', or about restaurants.",
    },
  ]);
  const [input, setInput] = useState("");

  // --- Data (MCP context) ---
  const restaurants = [
    { _id: "1", restaurantName: "Bandar Mess", promoted: true },
    { _id: "2", restaurantName: "Mayabazar Restaurant", promoted: true },
    { _id: "3", restaurantName: "Hotel Himaja", promoted: false },
    { _id: "4", restaurantName: "Rajula Ruchullu", promoted: false },
    { _id: "5", restaurantName: "Chowdary Mess", promoted: false },
    { _id: "6", restaurantName: "Hotel Rani", promoted: false },
  ];

  const products = [
    { productName: "Ghee Karam Dosa", category: "breakfast", price: 55, restaurantId: "2" },
    { productName: "Andhra Bhojanam", category: "meals", price: 120, restaurantId: "4" },
    { productName: "Chicken fry", category: "non-veg", price: 120, restaurantId: "3" },
    { productName: "Paneer Tikka Biryani", category: "biriyani", price: 200, restaurantId: "6" },
    { productName: "Rani Chicken Masala", category: "non-veg", price: 150, restaurantId: "6" },
    { productName: "Mayabazar Veg Thali", category: "meals", price: 130, restaurantId: "2" },
  ];

  // --- Message Handler ---
  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    processInput(input.toLowerCase());
    setInput("");
  };

  // --- MCP-style processing ---
  const processInput = (msg) => {
    // 1️⃣ Show all restaurants
    if (msg.includes("restaurant") || msg.includes("restaurants")) {
      const response = (
        <div className="restaurant-list">
          {restaurants.map((r, i) => (
            <div key={i} className="restaurant-card">
              <strong>{r.restaurantName}</strong>
              {r.promoted && <span style={{ color: "orange" }}> ⭐</span>}
            </div>
          ))}
        </div>
      );
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
      return;
    }

    // 2️⃣ Show products by category or restaurant
    const matchedCategory = ["breakfast", "meals", "biriyani", "veg", "non-veg"].find((c) =>
      msg.includes(c)
    );
    const matchedRestaurant = restaurants.find((r) =>
      msg.includes(r.restaurantName.toLowerCase())
    );

    let filteredProducts = [];
    if (matchedCategory) {
      filteredProducts = products.filter((p) => p.category.toLowerCase() === matchedCategory);
    } else if (matchedRestaurant) {
      filteredProducts = products.filter((p) => p.restaurantId === matchedRestaurant._id);
    }

    if (filteredProducts.length > 0) {
      const response = (
        <div className="product-list">
          {filteredProducts.map((p, i) => {
            const rest = restaurants.find((r) => r._id === p.restaurantId);
            return (
              <div key={i} className="product-card">
                <strong>{p.productName}</strong>
                <p>₹{p.price} — {rest?.restaurantName}</p>
              </div>
            );
          })}
        </div>
      );
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
      return;
    }

    // 3️⃣ Generic responses (simulated AI)
    const genericReplies = [
      "Hmm... that sounds delicious! 🍕",
      "Interesting! Tell me more.",
      "I'm not sure, but I can help you explore the menu! 🍽️",
      "That's a great question! You can check our restaurants or menu categories.",
      "Oops 😅 I didn’t get that, can you rephrase?",
    ];
    const reply = genericReplies[Math.floor(Math.random() * genericReplies.length)];
    setMessages((prev) => [...prev, { from: "bot", text: reply }]);
  };

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setIsOpen(!isOpen)}>💬</button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">TasteBot</div>
          <div className="chatbot-body">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.from}`}>
                {typeof msg.text === "string" ? msg.text : msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type something..."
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
