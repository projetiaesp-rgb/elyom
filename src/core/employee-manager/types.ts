import { Mission } from "../mission-engine";

export interface Employee {
  id: string;
  role: string;
  name: string;
  description: string;
  busy: boolean;
  execute(mission: Mission): Promise<any>;
}