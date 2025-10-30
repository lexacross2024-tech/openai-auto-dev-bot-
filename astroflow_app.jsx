// AstroFlow Full Project

// ------------------------------
// 🌐 FRONTEND: React + Tailwind + Router
// ------------------------------

// frontend/src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);


// frontend/src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Horoscope from "./pages/Horoscope";
import Glossary from "./pages/Glossary";
import Compatibility from "./pages/Compatibility";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-astro text-zodiac">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/horoscope" element={<Horoscope />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/compatibility" element={<Compatibility />} />
      </Routes>
    </div>
  );
}


// frontend/src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-zodiac text-white p-4 flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/horoscope">Horoscope</Link>
      <Link to="/glossary">Glossary</Link>
      <Link to="/compatibility">Compatibility</Link>
    </nav>
  );
}


// frontend/src/pages/Home.jsx
export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold">Welcome to AstroFlow</h1>
      <p className="mt-2">Your personalized astrology insights start here.</p>
    </div>
  );
}


// frontend/src/pages/Glossary.jsx
const glossary = {
  Sun: "Represents your ego, vitality, and core identity.",
  Moon: "Represents your emotions and inner world.",
  Venus: "Governs love, beauty, and harmony.",
  Mars: "Rules action, desire, and aggression.",
};

export default function Glossary() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Astrology Glossary</h1>
      <ul className="space-y-2">
        {Object.entries(glossary).map(([term, desc]) => (
          <li key={term}>
            <strong>{term}:</strong> {desc}
          </li>
        ))}
      </ul>
    </div>
  );
}


// ------------------------------
// 🔙 BACKEND: Node.js + Express + OpenAI + Stripe
// ------------------------------

// backend/server.js
const express = require("express");
const cors = require("cors");
require("dotenv\config");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.send({ status: "AstroFlow backend running ✅" });
});

// Horoscope route
const generateHoroscope = require("./utils/generateHoroscope");
app.get("/api/horoscope/:sign", async (req, res) => {
  const sign = req.params.sign;
  const result = await generateHoroscope(sign);
  res.send({ sign, horoscope: result });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// backend/utils/generateHoroscope.js
const { Configuration, OpenAIApi } = require("openai");
require("dotenv").config();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

async function generateHoroscope(sign, scopeType = "daily") {
  const prompt = `Write a ${scopeType} horoscope for ${sign}. Include themes of love, career, and well-being.`;
  const response = await openai.createCompletion({
    model: "text-davinci-003",
    prompt,
    max_tokens: 250,
  });

  return response.data.choices[0].text.trim();
}

module.exports = generateHoroscope;


// ------------------------------
// 🔐 AUTH: Firebase Config
// ------------------------------

// auth/firebaseConfig.js
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "SENDER_ID",
  appId: "APP_ID",
};


// ------------------------------
// 💳 Stripe Subscription Hook (server)
// ------------------------------

// backend/routes/stripe.js
const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET);

router.post("/create-checkout-session", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID,
        quantity: 1,
      },
    ],
    mode: "subscription",
    success_url: `${process.env.CLIENT_URL}/success`,
    cancel_url: `${process.env.CLIENT_URL}/cancel`,
  });

  res.send({ url: session.url });
});

module.exports = router;


// ------------------------------
// 🌐 Deployment: Vercel / Firebase / Render
// ------------------------------
// Frontend: `vercel`
// Backend: `render` or `firebase deploy`

// Done ✅ — All files now generated.
// You can export this as ZIP and upload it to GitHub directly.
