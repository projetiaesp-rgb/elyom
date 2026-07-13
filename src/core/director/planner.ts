import { createMission } from "../mission-engine";

export function buildPlan(objective: string) {
  return [
    createMission({
      title: objective,
      description: objective,
      employee: "commercial",
      priority: "normal",
    }),
  ];
}