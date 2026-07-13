import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";
import { supabase } from "../../../src/lib/supabase";
import { getSystemPrompt } from "../../../src/lib/prompts";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { messages, agent } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: getSystemPrompt(agent),
        },
        ...messages,
      ],
    });

    const answer =
  completion.choices?.[0]?.message?.content ??
  "Je n'ai pas pu générer de réponse.";

    // Sauvegarde du message utilisateur
    await supabase.from("messages").insert({
      conversation_id: agent,
      role: "user",
      content: messages[messages.length - 1].content,
    });

    // Sauvegarde de la réponse IA
    await supabase.from("messages").insert({
      conversation_id: agent,
      role: "assistant",
      content: answer,
    });

    return NextResponse.json({
      message: answer,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Erreur lors de la génération de la réponse.",
      },
      {
        status: 500,
      }
    );
  }
}