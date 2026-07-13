import { Mission } from "./types";

export function completeMission(
  mission: Mission,
  result: string
): Mission {
  return {
    ...mission,
    status: "completed",
    completedAt: new Date(),
    result,
  };
}