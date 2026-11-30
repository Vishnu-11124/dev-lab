import express, { response } from "express";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Health check
app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Welcome to AI server",
  });
});

// Generate AI response

app.post("/ai", async (req, res) => {
  const { input } = req.body;
  let response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: input,
  });

  return res.json({ response: response.text });
});

const main = async () => {
  let response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "hello",
  });
  if (response) {
    console.log("Result:", response.text);
  } else {
    console.log("Not available");
  }
};

// main();

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
