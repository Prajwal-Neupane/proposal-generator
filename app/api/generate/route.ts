// src/app/api/generate/route.ts
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { jobDescription, userBio, type } = await req.json();

    if (!jobDescription || !userBio) {
      return NextResponse.json(
        { error: "Missing job description or bio" },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const modelName = "gemini-2.5-flash"; // or 'gemini-2.5-flash' if available in your quota

    const prompt = `
You are an expert career coach helping non-native English speakers from South Asia write natural, confident proposals and cover letters.

User is: ${
      type === "freelancer"
        ? "a freelancer pitching for a project"
        : "a student applying for internship/scholarship/job"
    }

Job/Project description:
${jobDescription}

User's background:
${userBio}

Instructions:
- Write in natural, professional English
- Avoid robotic or overly formal phrases
- Highlight relevant skills and enthusiasm
- For freelancers: Address client pain points, show value, include call-to-action
- For students: Emphasize eagerness to learn, academic passion, any relevant projects
- Keep length appropriate (300–500 words)
- Provide 1 strong version
`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    // Safe access to text property
    const generatedText = response.text;

    if (generatedText === undefined || generatedText.trim() === "") {
      console.warn("No text in response:", response); // Log full response for debugging
      return NextResponse.json(
        { error: "No proposal text was generated. Try rephrasing your input." },
        { status: 500 }
      );
    }

    return NextResponse.json({ proposal: generatedText });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate proposal" },
      { status: 500 }
    );
  }
}
