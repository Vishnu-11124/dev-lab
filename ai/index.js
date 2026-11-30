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

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",

      config: {
        systemInstruction: "You are an assistant and your name is Lava.",
      },

      contents: [
        {
          role: "user",
          parts: [{ text: input }],
        },
      ],
    });

    return res.json({ response: response.text });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Something went wrong" });
  }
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
