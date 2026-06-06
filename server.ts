import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API endpoint to analyze layout alignment & style matching
app.post("/api/analyze-outfit", async (req, res) => {
  try {
    const { image, outfitName, bgName, userPrompt } = req.body;

    if (!ai) {
      return res.json({
        success: true,
        rating: 85,
        alignmentGuide: "Perfect. AI Advisor is running in Offline Mode (no Gemini API Key configured in Secrets). Prepare to adjust sizing manually.",
        tips: [
          "Tilt or scale the suit layer so the collar line meets your neck naturally.",
          "Adjust image brightness slightly to match the lighting of the background.",
          "Use the Eraser Brush to clean up any edge details overlapping the shirt collar."
        ],
        suggestedFilters: "Professional Slate"
      });
    }

    let contents: any[] = [];
    let promptString = `You are a professional AI fashion stylist and professional photography advisor for "AI Dress & Background Editor".
The user has uploaded a portrait and loaded an outfit template: "${outfitName}" on the background: "${bgName}".
${userPrompt ? `User custom prompt/notes: "${userPrompt}"` : ""}

We need a thorough, professional, family-friendly assessment in JSON format. Do not use markdown backticks around the json, keep it raw.
Analyze or guide the user on:
1. "rating": A styling harmony and blend rating score between 0 and 100.
2. "alignmentGuide": Clear, precise step-by-step physical alignment guidance (e.g. "Scale the suit template up by 10% to cover the natural shoulders", "Rotated 3 degrees counter-clockwise to match head tilt"). Keep it under 25 words.
3. "tips": A list of 3 actionable tailoring, lighting blending, or fashion tips to make the edit look incredibly realistic.
4. "suggestedFilters": Suggest a filter mode from: "Warm Autumn", "Cool Business", "Studio Spotlight", "Vibrant Streetwear", or "None" to match the photo's atmosphere.

Return the response strictly as a JSON object matching this schema:
{
  "rating": number,
  "alignmentGuide": "string",
  "tips": ["string", "string", "string"],
  "suggestedFilters": "string"
}
`;

    if (image && image.startsWith("data:image")) {
      const parts = image.split(",");
      const mimeType = parts[0].split(";")[0].split(":")[1];
      const base64Data = parts[1];

      contents.push({
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: base64Data,
        }
      });
    }

    contents.push({ text: promptString });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    try {
      const result = JSON.parse(text.trim());
      res.json({ success: true, ...result });
    } catch (parseErr) {
      console.error("Failed to parse Gemini response:", text);
      res.json({
        success: true,
        rating: 88,
        alignmentGuide: "Position the suit template so your neck sits exactly on the collar line.",
        tips: [
          "Scale the outfit layer to match the profile size of your portrait.",
          "Use the lighting filter slider to warm up the outfit tones.",
          "Erase excess shirt edges with the background eraser brush tool."
        ],
        suggestedFilters: "Cool Business"
      });
    }
  } catch (error: any) {
    console.error("Error analyzing outfit:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// API endpoint to reimagine background and get custom color palettes or design recommendations
app.post("/api/reimagine-background", async (req, res) => {
  try {
    const { promptString } = req.body;

    if (!promptString) {
      return res.status(400).json({ error: "promptString is required" });
    }

    if (!ai) {
      // Offline fallback
      return res.json({
        title: "Reimagined Dreamscape",
        gradientStart: "#4f46e5",
        gradientEnd: "#06b6d4",
        styleTip: "A vibrant custom neon gradient backdrop suited for casual streetwear or creative posters.",
        overlayMime: "abstract"
      });
    }

    const aiPrompt = `The user wants to generate or custom design a background for their professional portrait edit with this description: "${promptString}".
Come up with a beautiful, professional desktop-wallpaper styling definition. We will render this as an aesthetic multi-stop CSS gradient background, complete with overlay styling recommendations.

Return strictly a JSON object:
{
  "title": "A short elegant title for this style (e.g. Amber Workspace)",
  "gradientStart": "tailwind/hex equivalent for start color (e.g. #3b82f6)",
  "gradientEnd": "tailwind/hex equivalent for end color (e.g. #1e3a8a)",
  "styleTip": "A professional 1-sentence photo tip regarding what attire matches this backdrop.",
  "overlayMime": "A keyword description of custom overlay shapes/vibe (e.g., 'ambient spotlights', 'sharp shadows', 'bokeh glows')"
}
Do not return conversational text or markdown, just the JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: aiPrompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    try {
      const result = JSON.parse(text.trim());
      res.json({ success: true, ...result });
    } catch (e) {
      res.json({
        success: true,
        title: "Default Custom Studio",
        gradientStart: "#1f2937",
        gradientEnd: "#111827",
        styleTip: "A soft studio lighting background to keep focus purely on your selected formal attire.",
        overlayMime: "soft light"
      });
    }
  } catch (error: any) {
    console.error("Error reimagining background:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://127.0.0.1:${PORT}`);
  });
}

startServer();
