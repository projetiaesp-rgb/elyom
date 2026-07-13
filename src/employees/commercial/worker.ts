import { Mission } from "../../core/mission-engine";
import { Employee } from "../../core/employee-manager/types";

export const commercial: Employee = {

  role: "commercial",

  name: "Commercial IA",

  busy: false,

  async execute(mission: Mission) {

    console.log("📈 Commercial IA");

    console.log(mission.title);

    return {
      success: true,
      result: "Mission commerciale exécutée."
    };

  }

};