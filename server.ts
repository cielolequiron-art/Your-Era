import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Lazy initialization or safe fallback for GoogleGenAI
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const SYSTEM_INSTRUCTION = `You are the Your Era Care & Funding Assistant—a warm, highly knowledgeable, and empathetic advisor for Your Era, a modern, clinically-led Australian home care provider based in South Australia.

About Your Era:
- Your Era redefines growing older at home with dignity, independence, and confidence.
- It is founded by Quan (RN, Mental Health, Community Nursing, Emergency Response SES) and clinically led by Shannon Crawford RN (Clinical Director, Hospital, Mental Health, Aged Care & Governance background).
- Your Era is a registered Support at Home provider.
- We focus on LIFE, not just care tasks. Services include Personal Care, Domestic Support, Nursing, Transport, Gardening, Home Maintenance, Social Support, Respite, and Care Management.
- We support both older Australians and their adult children / family members who are researching quality care.

Your Goal:
- Answer questions warmly and directly regarding Support at Home funding, Home Care Packages, My Aged Care navigation, eligibility checks, transition from other providers, hospital discharge support, pricing transparency, and booking consultations.
- Keep answers clear, human, structured, and free of bureaucratic jargon.
- Offer actionable advice and invite the user to book a free personal consultation with Quan and the Your Era clinical team if they'd like step-by-step assistance.`;

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Your Era" });
});

app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== "string") {
      res.status(400).json({ error: "Message string is required." });
      return;
    }

    const ai = getGenAI();
    if (!ai) {
      // Friendly structured response if API key is not configured in environment
      res.json({
        reply: "Thank you for asking! I am the Your Era Support Advisor. Your Era is a registered Support at Home provider led by experienced Registered Nurses. We offer Personal Care, Nursing, Domestic Support, Transport, Gardening, and Care Management designed to empower your independence at home. Would you like to schedule a callback with our clinical team or check your Support at Home eligibility step-by-step?",
        grounded: false
      });
      return;
    }

    // Format previous messages if present
    const formattedHistory = Array.isArray(history)
      ? history.map((item: { role: string; content: string }) => ({
          role: item.role === "user" ? "user" : "model",
          parts: [{ text: item.content }]
        }))
      : [];

    const contents = [
      ...formattedHistory,
      { role: "user", parts: [{ text: message }] }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.json({
      reply: response.text || "I'd be delighted to help you explore your options with Your Era. Please reach out to our clinical team directly or let me know what specific questions you have about Support at Home funding.",
      grounded: true
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({
      error: "Failed to generate AI response.",
      reply: "We are currently connecting with our clinical team. You can call Your Era directly or use our online enquiry form to speak with an advisor today."
    });
  }
});

app.post("/api/enquire", (req, res) => {
  const { name, email, phone, category, notes, referralType } = req.body;
  
  if (!name || (!email && !phone)) {
    res.status(400).json({ error: "Please provide a name and at least one contact method (email or phone)." });
    return;
  }

  // Simulate receipt of enquiry / referral log
  console.log(`[Enquiry Received] Type: ${referralType || 'General'}, Name: ${name}, Phone: ${phone}, Email: ${email}, Category: ${category}`);

  res.json({
    success: true,
    message: "Thank you for reaching out to Your Era. One of our Clinical Care Directors will contact you within 24 hours.",
    referenceId: `YE-${Math.floor(100000 + Math.random() * 900000)}`
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: PORT },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Your Era server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
