# FeeSense • SESMag Fee Persona App (v2)

This version parses PDFs **locally** with `pdf-parse` so you can upload large files
without hitting OpenAI's file size limits.

- `client/` – React + Vite + Tailwind + Firebase UI
- `server/` – Node + Express backend that:
  - extracts text from PDF,
  - sends text to OpenAI Responses API with the Fee SESMag persona,
  - and supports chat.

## How to run

1. **Backend**

```bash
cd server
npm install
cp .env.example .env
# paste your real OpenAI API key into .env
npm run dev
```

2. **Frontend**

```bash
cd client
npm install
# create client/.env.local with your Firebase config
npm run dev
```

3. Open the Vite dev URL (e.g. http://localhost:5173).
