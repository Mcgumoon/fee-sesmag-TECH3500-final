//import girlIcon from "/assets/girl.png";
import girlIcon from "../assets/girl.png";

export default function MessageBubble({ role, content }) {
  const isFee = role === "assistant";

  return (
    <div
      className={`flex items-start mb-3 gap-2 ${
        isFee ? "justify-start" : "justify-end"
      }`}
    >
      {/* Fee Avatar */}
      {isFee && (
        <img
          src={girlIcon}
          alt="Fee avatar"
          className="w-10 h-10 rounded-full border border-lilac shadow-soft object-cover bg-white"
        />
      )}

      {/* Chat Bubble */}
      <div
        className={`max-w-[80%] max-h-[260px] overflow-y-auto rounded-2xl px-4 py-3 shadow-soft 
                    text-sm leading-relaxed scrollbar-thin scrollbar-thumb-lilac 
                    scrollbar-track-lavender-soft ${
                      isFee
                        ? "bg-white text-fee-ink border border-lilac"
                        : "bg-lilac-deep text-white"
                    }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-wide mb-1 opacity-70">
          {isFee ? "Fee (SESMag persona)" : "You"}
        </p>
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  );
}
