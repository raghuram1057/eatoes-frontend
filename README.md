Eatoes – Restaurant Admin Dashboard

A full-stack MERN application built as part of the Eatoes Intern Technical Assessment.
This dashboard allows restaurant owners to manage menu items, track orders, update inventory, and view analytics.

🚀 Live Deployments

frontend (netlify):
https://697fa2fbd8053e4da17da243--luminous-cupcake-cc716a.netlify.app/

git hub : https://github.com/raghuram1057/eatoes-frontend.git

Backend (Render)

🔗 https://eatoes-backend-cmzt.onrender.com

GitHub Repository

🔗 https://github.com/raghuram1057/eatoes-backend

📌 Table of Contents

Objective

Tech Stack

Features

Project Structure

Backend Setup

Frontend Setup

API Endpoints

Example Code

Advanced Features

Deployment Guide

🎯 Objective

Build a full-stack Restaurant Admin Dashboard that includes:

✔ Menu CRUD Operations
✔ Search & Filtering
✔ Inventory Availability Toggles
✔ Order Management
✔ Analytics (Top Sellers)
✔ Optimistic UI & Debouncing
✔ Responsive Tailwind UI

🛠️ Tech Stack
Backend

Node.js (v18+)

Express.js

MongoDB + Mongoose

dotenv, cors

Frontend

React (CRA or Vite)

Axios

Tailwind CSS

lucide-react (icons)

Tools

Postman / REST Client

MongoDB Atlas

Render (Backend Deployment)

Netlify (Frontend Deployment)

📂 Project Structure
root/
├── server/
│   ├── config/             # DB Connection (db.js)
│   ├── models/             # Mongoose Schemas (MenuItem.js, Order.js)
│   ├── routes/             # API Endpoints (menuRoutes.js, orderRoutes.js)
│   ├── controllers/        # Logic for routes
│   ├── scripts/            # Seed script (seed.js)
│   ├── .env                # Environment variables
│   └── server.js           # Entry point
└── client/
    ├── src/
    │   ├── components/     # UI Parts (Navbar, MenuCard, OrderRow)
    │   ├── hooks/          # Custom Hooks (useDebounce.js, useFetch.js)
    │   ├── context/        # Global State (MenuContext.js)
    │   ├── pages/          # Full pages (MenuManagement, Dashboard)
    │   └── App.js          # Routing & Main Layout
    └── public/

🧩 Features

CRUD operations for Menu items

Search with Debounce

Availability toggle (Optimistic UI)

Order list & status updates

Analytics using MongoDB Aggregation

Mobile-responsive UI using Tailwind

⚙️ Backend Setup
1️⃣ Clone the Repository
git clone https://github.com/raghuram1057/eatoes-backend.git
cd eatoes-backend

2️⃣ Install Dependencies
npm install

3️⃣ Create .env
MONGODB_URI=your_atlas_connection_string
PORT=5000

4️⃣ Start the Server
npm start

🎨 Frontend Setup (If included)
cd client
npm install
npm start

📡 API Endpoints
MENU ROUTES
Method	Endpoint	Description
GET	/menu	Get all items + filters
GET	/menu/search?q=	Search menu
POST	/menu	Add menu item
PUT	/menu/:id	Update menu item
DELETE	/menu/:id	Remove item
PATCH	/menu/:id/availability	Toggle availability
ORDER ROUTES
Method	Endpoint	Description
GET	/orders?page=1	Paginated orders
PATCH	/orders/:id/status	Update order status
🧪 Example Code Snippets
📘 Mongoose Schema
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  category: {
    type: String,
    enum: ['Appetizer', 'Main Course', 'Dessert', 'Beverage'],
    required: true
  },
  price: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

menuItemSchema.index({ name: 'text', ingredients: 'text' });

⏳ useDebounce Hook
import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

⚡ Optimistic UI Toggle
const toggleAvailability = async (id, currentStatus) => {
  const updatedMenu = menu.map(item =>
    item._id === id ? { ...item, isAvailable: !currentStatus } : item
  );
  setMenu(updatedMenu);

  try {
    await axios.patch(`/menu/${id}/availability`);
  } catch (err) {
    setMenu(previousMenuState);
    alert("Failed to update. Reverting...");
  }
};

📊 MongoDB Aggregation – Top Sellers
return await Order.aggregate([
  { $unwind: "$items" },
  { $group: {
      _id: "$items.menuItem",
      totalQty: { $sum: "$items.quantity" }
  }},
  { $lookup: {
      from: "menuitems",
      localField: "_id",
      foreignField: "_id",
      as: "details"
  }},
  { $sort: { totalQty: -1 } },
  { $limit: 5 }
]);

🚀 Deployment Guide
MongoDB Atlas

Create a cluster

Add user & password

Whitelist: 0.0.0.0/0

Copy connection string

Render (Backend)

Create Web Service → Upload server folder

Set environment variable MONGODB_URI

Deploy

Netlify (Frontend)

Add environment variable:

REACT_APP_API_URL=https://eatoes-backend-cmzt.onrender.com



🙌 Author

Raghu Ram

🚀 Live Deployment

Backend (Render):
https://eatoes-backend-cmzt.onrender.com

GitHub Repository:
https://github.com/raghuram1057/eatoes-backend

frontend (netlify):
https://697fa2fbd8053e4da17da243--luminous-cupcake-cc716a.netlify.app/
git hub : https://github.com/raghuram1057/eatoes-frontend.git




<video controls src="Recording 2026-02-02 002325-2.mp4" title="Title"></video> ![alt text](<Screenshot 2026-02-02 002039-2.jpg>) ![alt text](<Screenshot 2026-02-02 002106-2.jpg>)
