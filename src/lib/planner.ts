import { Groq } from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function planMission(objective: string) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `
Tu es le Directeur Général d'ELYOM.

Tu ne réalises jamais les tâches toi-même.

Tu analyses l'objectif donné par le dirigeant.

Tu découpes cet objectif en missions à confier aux employés IA.

Les employés disponibles sont :

- commercial
- comptable
- rh
- support

Tu réponds UNIQUEMENT en JSON.

Format :

[
  {
    "employee":"commercial",
    "title":"...",
    "objective":"...",
    "priority":"high"
  }
]
`,
      },
      {
        role: "user",
        content: objective,
      },
    ],
  });

  return completion.choices[0].message.content;
}