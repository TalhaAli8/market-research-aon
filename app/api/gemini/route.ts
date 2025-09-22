import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");
const groundingTool = {
  googleSearch: {},
};
const config = {
  tools: [groundingTool],
};

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {"responseMimeType":"application/json"},
    // @ts-expect-error: config is fine but is a lint error
    config,
})

export async function POST(request: Request): Promise<Response> {
    const data = await request.json();
    const prompt = data.prompt || "Explain how AI works";

    const result = await model.generateContent(prompt);

    return Response.json({
        summary: result.response.text(),
    });
}