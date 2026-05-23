import { ChatGroq } from "@langchain/groq";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { question } = await req.json();

        const llm = new ChatGroq({
            apiKey: process.env.GROQ_API_KEY,
            model: "llama-3.3-70b-versatile",
            temperature: 0
        });

        const response = await llm.invoke([
            ["system", "You are an IIT JEE advanced tutor. Explain concepts clearly and concisely."],
            ["user", question]
        ]);

        return NextResponse.json({ answer: response.content });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to run agent" }, { status: 500 });
    }

}