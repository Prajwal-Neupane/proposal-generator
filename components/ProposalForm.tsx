// src/components/ProposalForm.tsx
"use client";

import { useState } from "react";
import GeneratedProposal from "./GeneratedProposal";
import { Loader2 } from "lucide-react"; // ← install lucide-react if you want nice icons

export default function ProposalForm() {
  const [jobDescription, setJobDescription] = useState("");
  const [userBio, setUserBio] = useState("");
  const [type, setType] = useState<"freelancer" | "student">("freelancer");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription, userBio, type }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data.proposal);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Type Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            I am applying as a
          </label>
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "freelancer" | "student")
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm transition"
          >
            <option value="freelancer">
              Freelancer (Upwork / client pitch)
            </option>
            <option value="student">
              Student (internship / scholarship / job)
            </option>
          </select>
        </div>

        {/* Job Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job / Project Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={7}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm resize-y min-h-[140px] transition"
            placeholder="Paste the full job post or project description here..."
            required
          />
        </div>

        {/* About You */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            About me (skills, experience, recent projects)
          </label>
          <textarea
            value={userBio}
            onChange={(e) => setUserBio(e.target.value)}
            rows={5}
            className="w-full px-4 py-3 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm resize-y min-h-[120px] transition"
            placeholder="e.g., Final-year CS student from Kathmandu | Built 3 React apps | 1 year freelance | Strong in Next.js & Tailwind..."
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl shadow-md transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating your proposal...
            </>
          ) : (
            "Generate Professional Proposal"
          )}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {result && <GeneratedProposal text={result} />}
    </div>
  );
}
