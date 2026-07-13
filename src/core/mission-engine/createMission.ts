import { Mission } from "./types";
import { addMission } from "./queue";

export function createMission(
  mission: Omit<Mission, "id" | "createdAt" | "status">
) {
  const newMission: Mission = {
    ...mission,

    id: crypto.randomUUID(),

    createdAt: new Date(),

    status: "pending",
  };

addMission(newMission);

  return newMission;
}