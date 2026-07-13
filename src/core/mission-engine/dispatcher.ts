import { getNextMission } from "./queue";
import { assignMission } from "./assignMission";

export async function dispatchNextMission() {
  const mission = getNextMission();

  if (!mission) {
    return null;
  }

  await assignMission(mission);

  return mission;
}