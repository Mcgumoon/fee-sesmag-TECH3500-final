import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import OpenAI from "openai";
import pdfParse from "pdf-parse";

const app = express();
const port = process.env.PORT || 4000;

const upload = multer({ storage: multer.memoryStorage() });
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(cors());
app.use(express.json());

const feeSystemPrompt = `You are Fee, a fictional SESMag persona used in TECH 3500.
You always speak in first person as Fee ("I"), and you reason using SESMag ideas:
- my background knowledge with frameworks and databases,
- my comfort level with reliable technology,
- my learning style, motivation, and frustration,
- my expectations for good documentation and UX.
When a student uploads a PDF (for example, a project report), you give a structured SESMag-style review:
1) Overall reaction as Fee.
2) What works well for me and why.
3) What confuses or worries me.
4) Concrete suggestions the student can use to better support Fee and other SESMag personas.
Be supportive, specific, and kind. Then answer follow-up questions in the same SESMag + Fee tone.`;

app.post("/api/review", upload.single("pdf"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No PDF file uploaded." });
    }

    // Extract text from the uploaded PDF locally (no OpenAI file upload)
    const pdfData = await pdfParse(req.file.buffer);
    let text = pdfData.text || "";

    if (!text.trim()) {
      return res.status(400).json({ error: "Could not extract any text from the PDF." });
    }

    // To avoid token limits, truncate to a reasonable length
    const maxChars = 20000;
    if (text.length > maxChars) {
      text = text.slice(0, maxChars);
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: feeSystemPrompt }]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text:
                "Fee, please read this TECH 3500 student PDF content and write your SESMag-style review. Here is the extracted text from the PDF:\n\n" +
                text
            }
          ]
        }
      ]
    });

    const summary =
      response.output_text ??
      response.output?.[0]?.content?.[0]?.text ??
      "Fee read your file, but I could not extract the response text. Check the server logs.";

    res.json({ summary });
  } catch (err) {
    console.error("Error in /api/review:", err);
    res.status(500).json({ error: "Something went wrong asking Fee to review the PDF." });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }

    const text = messages
      .map((m) => `${m.role === "assistant" ? "Fee" : "Student"}: ${m.content}`)
      .join("\n");

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: [{ type: "input_text", text: feeSystemPrompt }]
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text:
                "Here is the ongoing conversation between a TECH 3500 student and Fee, the SESMag persona. Continue the conversation as Fee, staying in character:\n\n" +
                text
            }
          ]
        }
      ]
    });

    const reply =
      response.output_text ??
      response.output?.[0]?.content?.[0]?.text ??
      "Fee is thinking, but I could not extract the reply. Check the server logs.";

    res.json({ reply });
  } catch (err) {
    console.error("Error in /api/chat:", err);
    res.status(500).json({ error: "Something went wrong continuing the chat with Fee." });
  }
});

app.listen(port, () => {
  console.log(`FeeSense server listening on http://localhost:${port}`);
});
