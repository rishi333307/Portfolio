"use client";

import { useState } from "react";

/**
 * Client island — generates a real .pdf file from the resume content
 * and triggers a direct browser download. No print dialog involved:
 * html2pdf.js (html2canvas + jsPDF under the hood) renders the
 * "#resume-content" element to a canvas and saves it as a PDF.
 */
export default function PrintButton() {
  const [isGenerating, setIsGenerating] = useState(false);

  async function handleDownload() {
    setIsGenerating(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const element = document.getElementById("resume-content");
      if (!element) return;

      await html2pdf()
        .set({
          margin: 10,
          filename: "Bhojraj_Singh_Shekhawat_Resume.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(element)
        .save();
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating}
      className="no-print rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isGenerating ? "Generating PDF…" : "Download as PDF"}
    </button>
  );
}
