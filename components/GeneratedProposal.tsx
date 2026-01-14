// src/components/GeneratedProposal.tsx
"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  text: string;
}

export default function GeneratedProposal({ text }: Props) {
  return (
    <div className="mt-12 border-t pt-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Your Generated Proposal
        </h2>
        <button
          onClick={() => navigator.clipboard.writeText(text)}
          className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 transition"
        >
          📋 Copy full text
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 prose prose-blue max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
      </div>

      <p className="mt-4 text-sm text-gray-500 text-center">
        Feel free to edit and personalize before sending!
      </p>
    </div>
  );
}
