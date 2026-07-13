import { plan } from "../planner";

import {
  createMission,
  addMission,
  getQueue,
} from "../mission-engine";

export async function execute(prompt: string) {
  const planned = plan(prompt);

  for (const mission of planned) {
    addMission(createMission(mission));
  }

  return getQueue();
}