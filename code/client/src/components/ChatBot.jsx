import React, { useState } from "react";
import "../styles/ChatBot.css"; // optional CSS file for styling

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hey 👋 I'm TasteBot! Ask me for categories like 'breakfast', 'meals', 'biriyani', 'veg', or 'non-veg'." }
  ]);
  const [input, setInput] = useState("");

  // --- Restaurants ---
  const restaurants = [
    { _id: "685a97db0e3a9f751cb2deee", restaurantName: "Bandar Mess" },
    { _id: "685a97480e3a9f751cb2dee7", restaurantName: "Mayabazar Restaurant" },
    { _id: "685fc98643e39fc366a2d34d", restaurantName: "Hotel Himaja" },
    { _id: "685a95490e3a9f751cb2dedb", restaurantName: "Rajula Ruchullu" },
    { _id: "685a95e60e3a9f751cb2dee1", restaurantName: "Chowdary Mess" },
    { _id: "685a98450e3a9f751cb2def4", restaurantName: "Hotel Rani" },
  ];

  // --- All products (static) ---
  const products = [
    { productName: "Ghee Karam Dosa", category: "breakfast", price: 55, restaurantId: "685a97480e3a9f751cb2dee7", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI_kxyi8XSwW5LFf94Jlk-cw8j5ib9AJKHBw&s" },
    { productName: "Andhra Bhojanam", category: "meals", price: 120, restaurantId: "685a95490e3a9f751cb2dedb", imageUrl: "https://www.shutterstock.com/image-photo/andhra-pradesh-traditional-thali-india-600nw-2172140155.jpg" },
    { productName: "Chicken fry", category: "non-veg", price: 120, restaurantId: "685d4ed570c701d1cfec7686", imageUrl: "https://spiceeats.com/wp-content/uploads/2021/05/Simple-Chicken-Fry.jpg" },
    { productName: "Royyala Vepudu", category: "non-veg", price: 180, restaurantId: "685a97480e3a9f751cb2dee7", imageUrl: "https://assets.epicurious.com/photos/614b8f5d8d69f1fc17e86281/1:1/w_3451,h_3451,c_limit/Stir_fried_prawns_FMOL_1.jpg" },
    { productName: "Chicken Fry", category: "non-veg", price: 100, restaurantId: "685a95490e3a9f751cb2dedb", imageUrl: "https://spiceeats.com/wp-content/uploads/2021/05/Simple-Chicken-Fry.jpg" },
    { productName: "Paneer Tikka Biryani", category: "biriyani", price: 200, restaurantId: "685a98450e3a9f751cb2def4", imageUrl: "https://ministryofcurry.com/wp-content/uploads/2023/10/paneer-biryani_-9.jpg" },
    { productName: "Rani Chicken Masala", category: "non-veg", price: 150, restaurantId: "685a98450e3a9f751cb2def4", imageUrl: "https://www.whiskaffair.com/wp-content/uploads/2021/10/Andhra-Chicken-…" },
    { productName: "Rani Deluxe Meals", category: "meals", price: 140, restaurantId: "685a98450e3a9f751cb2def4", imageUrl: "https://www.whiskaffair.com/wp-content/uploads/2021/10/Andhra-Chicken-Curry-2-3.jpg" },
    { productName: "Chepala Pulusu", category: "non-veg", price: 160, restaurantId: "685a97db0e3a9f751cb2deee", imageUrl: "https://vismaifood.com/storage/app/uploads/public/464/268/b29/thumb__700_0_0_0_auto.jpg" },
    { productName: "Gutthi Vankaya Curry", category: "veg", price: 90, restaurantId: "685a95490e3a9f751cb2dedb", imageUrl: "https://www.pavaniskitchen.com/wp-content/uploads/2018/05/vankaya-curry.jpg" },
    { productName: "Fish Biryani", category: "biriyani", price: 180, restaurantId: "685a97db0e3a9f751cb2deee", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRatVNxYi3soeDrQkLFtrLiB_MdSqX_aIt6nQ&s" },
    { productName: "Upma with Chutney", category: "breakfast", price: 35, restaurantId: "685a98450e3a9f751cb2def4", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXtOUS_0HX0oXJiGG9t46FwVW5r59UKQUCFw&s" },
    { productName: "Aloo Tomato Curry", category: "veg", price: 60, restaurantId: "685a98450e3a9f751cb2def4", imageUrl: "https://www.livingsmartandhealthy.com/wp-content/uploads/2024/08/aloo-tamatar-sabzi-recipe03.jpg" },
    { productName: "Idli Vada", category: "breakfast", price: 45, restaurantId: "685a95e60e3a9f751cb2dee1", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBuCIbe25Npa7hE9Qg8PY5UUY9CD1Ul6Xy3w&s" },
    { productName: "Beerakaya Curry", category: "veg", price: 70, restaurantId: "685a97db0e3a9f751cb2deee", imageUrl: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/03/beerakaya-fry-recipe-500x500.jpg" },
    { productName: "Pesarattu", category: "breakfast", price: 40, restaurantId: "685a95490e3a9f751cb2dedb", imageUrl: "https://static.toiimg.com/thumb/62296013.cms?imgsize=610059&width=800&height=800" },
    { productName: "Chowdary Special Meals", category: "meals", price: 110, restaurantId: "685a95e60e3a9f751cb2dee1", imageUrl: "https://b.zmtcdn.com/data/pictures/9/21829/89d036bc4157a5dcad9b29b9527…" },
    { productName: "Bendakaya Fry", category: "veg", price: 80, restaurantId: "685a95e60e3a9f751cb2dee1", imageUrl: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/03/beerakaya-fry-recipe-500x500.jpg" },
    { productName: "Punugulu", category: "breakfast", price: 35, restaurantId: "685a97db0e3a9f751cb2deee", imageUrl: "https://i.pinimg.com/736x/ba/e2/84/bae28405da5733400690e4ebe855db98.jpg" },
    { productName: "Natu Kodi Pulusu", category: "non-veg", price: 150, restaurantId: "685a95e60e3a9f751cb2dee1", imageUrl: "https://vismaifood.com/storage/app/uploads/public/01b/0b1/a09/thumb__700_0_0_0_auto.jpg" },
    { productName: "Bandar Special Meals", category: "meals", price: 115, restaurantId: "685a97db0e3a9f751cb2deee", imageUrl: "https://s3-ap-southeast-1.amazonaws.com/img.tasteofcity.com/tasteimages/201701/image_original/BA1BCBD3D0BEA75D_47--Ariya-Nivaas-ki-Special-Meals.jpg" },
    { productName: "Mayabazar Veg Thali", category: "meals", price: 130, restaurantId: "685a97480e3a9f751cb2dee7", imageUrl: "https://content.jdmagicbox.com/comp/durgapur/c9/9999px343.x343.191112202612.b8c9/catalogue/hungry-tiger-sagarbhanga-durgapur-bengali-delivery-restaurants-1j4qv8zxhv.jpg" },
    { productName: "Tomato Pappu", category: "veg", price: 75, restaurantId: "685a97480e3a9f751cb2dee7", imageUrl: "https://www.maggi.in/sites/default/files/srh_recipes/c6c15056f5bc4b8d7835709d72665fe5.jpg" },
    { productName: "Gongura Chicken Biryani", category: "biriyani", price: 160, restaurantId: "685a95490e3a9f751cb2dedb", imageUrl: "https://c.ndtvimg.com/2022-12/cqpnekpo_biryani_625x300_23_December_22.jpg?im=FeatureCrop,algorithm=dnn,width=384,height=384" },
    { productName: "Mutton Fry Biryani", category: "biriyani", price: 190, restaurantId: "685a95e60e3a9f751cb2dee1", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL64QU2oeAYPk289-33qxDbTyU6m0R6o13TQ&s" },
    { productName: "Chicken Fry", category: "non-veg", price: 200, restaurantId: "685fc98643e39fc366a2d34d", imageUrl: "https://bing.com/th?id=OSK.5676db5685a63501f8400b42a872d251" },
    { productName: "Ulava Charu Chicken Biryani", category: "biriyani", price: 170, restaurantId: "685a97480e3a9f751cb2dee7", imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIAPu0y3ugwogwxCkii1YEFCo21sme3Jijf5odX5HAr895ZYgcJVHu-hXJ7JIGzsKjTls&usqp=CAU" },
  ];

  // --- Message handler ---
  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    processInput(input.toLowerCase());
    setInput("");
  };

  const processInput = (msg) => {
  // 🔹 Check if user wants restaurants
  if (msg.includes("restaurant") || msg.includes("restaurants")) {
    const response = (
      <div className="restaurant-list">
        {restaurants.map((r, i) => (
          <div key={i} className="restaurant-card">
            <strong>{r.restaurantName}</strong>
          </div>
        ))}
      </div>
    );
    setMessages((prev) => [...prev, { from: "bot", text: response }]);
    return; // exit so category check doesn't run
  }

  // 🔹 Check categories
  const matchedCategory = ["breakfast", "meals", "biriyani", "veg", "non-veg"].find((cat) =>
    msg.includes(cat)
  );

  if (matchedCategory) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === matchedCategory
    );
    if (filtered.length > 0) {
      const response = (
        <div className="chatbot-product-list">
          {filtered.map((p, i) => {
            const rest = restaurants.find((r) => r._id === p.restaurantId);
            return (
              <div key={i} className="chatbot-product-card">
                <img src={p.imageUrl} alt={p.productName} />
                <div>
                  <strong>{p.productName}</strong>
                  <p>₹{p.price} — {rest?.restaurantName}</p>
                </div>
              </div>
            );
          })}
        </div>
      );
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
    } else {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: `Sorry, I couldn’t find any ${matchedCategory} items 😅.` },
      ]);
    }
  } else {
    setMessages((prev) => [
      ...prev,
      { from: "bot", text: "Try asking for categories like 'breakfast', 'meals', 'biriyani', 'veg', or 'non-veg' 🍽️" },
    ]);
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
