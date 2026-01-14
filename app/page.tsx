// src/app/page.tsx
import ProposalForm from "@/components/ProposalForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Header / Branding */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">
            ProposalAI
            <span className="text-blue-600">.</span>
          </h1>
          <div className="text-sm text-gray-500">
            Powered by Gemini • Free for now
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-20">
        {/* Hero Text */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Write Winning Proposals & Cover Letters
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI-powered tool tailored for freelancers and students from South
            Asia. Natural, confident English – no robotic tone.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <ProposalForm />
        </div>

        {/* Footer note */}
        <p className="text-center text-sm text-gray-500 mt-10">
          Built with ❤️ in Nepal • Try generating 5–10 proposals today
        </p>
      </main>
    </div>
  );
}
