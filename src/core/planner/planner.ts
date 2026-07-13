import { Mission } from "../mission-engine";

export function plan(prompt: string): Omit<Mission, "id" | "createdAt" | "status">[] {
  const missions: Omit<Mission, "id" | "createdAt" | "status">[] = [];

  const p = prompt.toLowerCase();

  if (p.includes("devis")) {
    missions.push({
      title: "Créer un devis",
      description: prompt,
      employee: "commercial",
      priority: "high",
    });
  }

  if (p.includes("contrat")) {
    missions.push({
      title: "Vérifier un contrat",
      description: prompt,
      employee: "juridique",
      priority: "high",
    });
  }

  if (p.includes("facture")) {
    missions.push({
      title: "Traiter une facture",
      description: prompt,
      employee: "comptable",
      priority: "normal",
    });
  }

  if (p.includes("logo")) {
    missions.push({
      title: "Créer un logo",
      description: prompt,
      employee: "designer",
      priority: "normal",
    });
  }

  if (missions.length === 0) {
    missions.push({
      title: prompt,
      description: prompt,
      employee: "assistance",
      priority: "normal",
    });
  }

  return missions;
}