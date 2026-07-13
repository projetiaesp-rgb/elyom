import { assignMission } from "../mission-engine";
import { Mission } from "../mission-engine";

export function delegate(missions: Mission[]) {
  return missions.map(assignMission);
}