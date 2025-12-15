# FeeSense Server (Node + Express + OpenAI, with local PDF parsing)

Backend that:
- accepts PDF uploads,
- extracts text locally using pdf-parse,
- sends the text to the OpenAI Responses API in the Fee SESMag persona,
- and exposes a chat endpoint for follow-up conversation.

## Quick start

```bash
cd server
npm install
cp .env.example .env
# put your real OpenAI API key into .env
npm run dev
```

The frontend expects this server on `http://localhost:4000`.
