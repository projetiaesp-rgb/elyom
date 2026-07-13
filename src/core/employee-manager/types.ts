import { Mission } from "../mission-engine";

export interface Employee {

  role: string;

  name: string;

  busy: boolean;

  execute(mission: Mission): Promise<any>;

}