/**
 * "PDF", next to a price: the book is a file to download, nothing is shipped.
 * علامة PDF بجانب السعر: الكتاب ملف للتحميل.
 */
const PdfLabel = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex items-center rounded-[3px] bg-ivory px-1.5 py-0.5 font-sans text-[11px] font-bold leading-none tracking-[0.08em] text-ink ${className}`}
  >
    PDF
  </span>
);

export default PdfLabel;
