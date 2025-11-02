
# 🍽️ TasteHub – MERN Stack + React Native Food Ordering Platform

**TasteHub** is a full-stack food ordering platform built using the **MERN stack** with a companion **React Native mobile app**.
It enables users to browse restaurants, add items to their cart, and place orders seamlessly from web or mobile.
Restaurants can manage their menus and orders through a dedicated dashboard, while admins oversee and promote restaurants.

---

## 🚀 Features

### 👤 **User**

* Register/Login
* Browse restaurants and products (web & mobile)
* Add to cart and place orders
* View past orders and cancel live ones
* Seamless experience on both web and mobile apps

### 🍴 **Restaurant**

* Login/Register
* Dashboard to manage products and prices
* View and fulfill customer orders

### 🛡️ **Admin**

* Login
* View user and restaurant statistics
* Promote restaurants to homepage

---

## 🛠️ Tech Stack

| Layer             | Technology                                                 |
| ----------------- | ---------------------------------------------------------- |
| Frontend (Web)    | React.js (Context API)                                     |
| Frontend (Mobile) | React Native                                               |
| Backend           | Node.js + Express.js                                       |
| Database          | MongoDB                                                    |
| Auth              | bcrypt + Context API                                       |
| Styling           | CSS Modules / Plain CSS (Web) + Native Components (Mobile) |

---

## 📁 Folder Structure

```
TasteHub/
│
├── client/             # React web frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── styles/
│   │   └── App.js
│
├── mobile/             # React Native mobile app
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── context/
│   │   ├── navigation/
│   │   └── App.js
│
├── server/             # Node + Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js
│
└── documentation/      # Project reports
```

---

## ⚙️ Setup Instructions

### 📦 Prerequisites

* Node.js (v14 or above)
* MongoDB (local or Atlas)
* Expo CLI (for running the React Native app)

### 🧩 Installation

```bash
# 1. Clone the repository
git clone https://github.com/srinu0906/TasteHub-mern-stack.git

# 2. Install dependencies
cd client
npm install

cd ../server
npm install

cd ../mobile
npm install
```

---

## ▶️ Running the App

### 🖥️ Web Frontend

```bash
cd client
npm run dev
```

### ⚙️ Backend

```bash
cd server
npm start
```

### 📱 Mobile App

```bash
cd mobile
npx expo start
```

---

## 🔌 API Overview

### 🧑 User Routes

```
POST /api/users/signup
POST /api/users/login
POST /api/cart
POST /api/orders
```

### 🍴 Restaurant Routes

```
POST /api/restaurants/login
POST /api/restaurants/:id/products
GET /api/restaurants/:id/products
GET /api/restaurants/:id/orders
```

### 🛠 Admin Routes

```
GET /api/restaurants/all
POST /api/admin/promote/:id
```

---

## 🔐 Authentication

* Passwords are securely hashed using **bcrypt**
* **React Context API** manages authentication state on both web and mobile

---

## 🧪 Testing

* Manual testing through the web frontend and mobile app
* Backend verified with **Thunder Client / Postman**


---

## 🖼 Demo

📸 **Demo Video Link:** *[To be added]*
📱 **Mobile Demo (Expo):** *[To be added]*

---

## 🐞 Known Issues

* Payment gateway not yet integrated (dummy flow)
* Delivery partner module pending

---

## 🌱 Future Enhancements

* Integrate **Razorpay/Stripe** for real payments
* Add delivery partner tracking
* Push notifications
* Enhanced analytics for admins
* More advanced mobile app features (e.g., location-based restaurant suggestions)

---

## 📎 Documentation

All project documentation — ideation, design, planning, testing, and reports — are available in the `/documentation` folder.

---

## 🧑‍💻 Contributors

| Name         | Role               | Contribution                    |
| ------------ | ------------------ | ------------------------------- |
| **Srinu**    | Backend Developer  | Routes, APIs, Integration       |
| **Yasavi**  | Frontend Developer | UI Design and Implementation    |
| **Vivek** | Frontend Developer | Authentication & Frontend Logic |
| **Sowmya**     | Backend Developer  | Schemas & Controllers           |

---

## 📂 License

This project was developed as part of the **SmartBridge Full Stack Developer MERN Stack Internship Program**.

The source code is shared for **learning and demonstration purposes**.
You may use or extend the code for **educational or non-commercial use** with proper attribution.

> **License:** Educational / Non-commercial Use Only

---
