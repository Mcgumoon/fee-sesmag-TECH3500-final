export default function PdfUpload({ file, onFileChange, onSubmit, loading }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium uppercase tracking-wide text-fee-ink/70">
          Upload a PDF for Fee to review
        </label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-fee-ink
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0
                     file:text-sm file:font-semibold
                     file:bg-lilac file:text-fee-ink
                     hover:file:bg-lilac-deep hover:file:text-white
                     cursor-pointer"
        />
        {file && (
          <p className="text-xs text-fee-ink/80 mt-1 truncate">
            Selected: <span className="font-medium">{file.name}</span>
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={!file || loading}
        className="w-full inline-flex items-center justify-center gap-2 rounded-2xl
                   bg-lilac-deep text-white text-sm font-semibold py-3
                   shadow-soft hover:scale-[1.01] transition disabled:opacity-50
                   disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <span className="h-3 w-3 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            Asking Fee to read...
          </>
        ) : (
          "Upload & Ask Fee"
        )}
      </button>
    </div>
  );
}
