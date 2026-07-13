import { Mission } from "../../core/mission-engine";
import { Employee } from "../../core/employee-manager/types";

export const commercial: Employee = {
  id: "commercial",

  role: "commercial",

  name: "Commercial IA",

  description: "Gère les devis, les ventes et les prospects.",

  busy: false,

  async execute(mission: Mission) {
    console.log("📈 Commercial IA");
    console.log(mission.title);

    return {
      success: true,
      result: "Mission commerciale exécutée.",
    };
  },
};