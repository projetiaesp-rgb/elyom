import { Mission } from "./types";
import { getEmployee } from "../employee-manager";

export async function assignMission(
  mission: Mission
): Promise<Mission> {

  const employee = getEmployee(mission.employee);

  if (!employee) {
    throw new Error(`Employé introuvable : ${mission.employee}`);
  }

  mission.status = "assigned";
  mission.assignedAt = new Date();

  await employee.execute(mission);

  return mission;
}