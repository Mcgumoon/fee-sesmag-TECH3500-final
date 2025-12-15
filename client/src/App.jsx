import { useEffect, useState } from "react";
import { db, serverTimestamp } from "./firebase";
import { collection, addDoc, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import PdfUpload from "./components/PdfUpload.jsx";
import ChatPanel from "./components/ChatPanel.jsx";
import HistoryPanel from "./components/HistoryPanel.jsx";
import axios from "axios";

export default function App() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [history, setHistory] = useState([]);
  
  // NEW — store the last uploaded review to feed into ChatPanel
  const [lastReviewForChat, setLastReviewForChat] = useState("");

  useEffect(() => {
    const q = query(
      collection(db, "feeReviews"),
      orderBy("createdAt", "desc"),
      limit(20)
    );
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((doc) => {
        const d = doc.data();
        return {
          id: doc.id,
          fileName: d.fileName,
          snippet: (d.summary || "").slice(0, 140) + (d.summary?.length > 140 ? "..." : "")
        };
      });
      setHistory(items);
    });
    return () => unsub();
  }, []);

  // NEW — this will run after PDF upload success
  function handleUploadComplete(summary) {
    setLastReviewForChat(summary);
  }

  async function handleUpload() {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const res = await axios.post("http://localhost:4000/api/review", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      const summary = res.data.summary ?? "";

      await addDoc(collection(db, "feeReviews"), {
        fileName: file.name,
        summary,
        createdAt: serverTimestamp()
      });

      // NEW — send summary to chat
      handleUploadComplete(summary);

      alert("Fee finished the SESMag review! You can also talk to her on the right side.");
    } catch (err) {
      console.error(err);
      alert(
        "Upload failed. Please make sure your backend is running on port 4000 and your OpenAI key is set."
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-3 py-6">
      <div className="w-full max-w-6xl rounded-3xl bg-white/70 backdrop-blur shadow-soft border border-lilac/40 p-5 md:p-8 space-y-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-fee-ink flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-blush border border-lilac">
                ✨
              </span>
              FeeSense
            </h1>
            <p className="text-sm text-fee-ink/80 mt-1 max-w-xl">
              An SESMag-inspired AI buddy that mimics the Fee persona and reviews your PDFs from Fee&apos;s
              perspective. Built with React, Tailwind, Firebase, and the OpenAI API.
            </p>
          </div>
          <div className="text-xs text-right text-fee-ink/70">
            <p className="font-semibold">TECH 3500 • SESMag Final Project</p>
            <p>Upload a PDF, then chat with Fee about the review.</p>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-5">
          <section className="rounded-3xl bg-lavender-soft/80 border border-lilac/60 p-4 md:p-5 space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-fee-ink/80 flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lilac text-white text-xs">
                1
              </span>
              Upload & review
            </h2>
            <p className="text-xs text-fee-ink/80">
              Start by uploading a PDF (for example, your project report). Fee will read it using her SESMag
              lens and create a friendly review.
            </p>
            <PdfUpload
              file={file}
              onFileChange={setFile}
              onSubmit={handleUpload}
              loading={uploading}
            />

            <div className="mt-4 pt-4 border-t border-lilac/40">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-fee-ink/70 mb-1">
                Recent Fee reviews
              </h3>
              <HistoryPanel items={history} />
            </div>
          </section>

          <section className="rounded-3xl bg-white/90 border border-lilac/60 p-4 md:p-5 flex flex-col">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-fee-ink/80 flex items-center gap-2 mb-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blush text-fee-ink text-xs">
                2
              </span>
              Chat with Fee
            </h2>
            <p className="text-xs text-fee-ink/80 mb-3">
              Ask Fee follow-up questions based on your uploaded PDF. She will stay in character as the Fee
              SESMag persona.
            </p>

            {/* PASS THE SUMMARY TO CHAT PANEL */}
            <div className="flex-1 min-h-[260px]">
              <ChatPanel initialReview={lastReviewForChat} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
