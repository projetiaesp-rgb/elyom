import { Employee } from "../../core/employee-manager/types";
import { executeCommercialMission } from "./worker";

export const commercial: Employee = {
  id: "commercial",

  name: "Commercial IA",

  role: "commercial",

  description: "Gère les devis, prospects, clients et ventes.",

  busy: false,

  async execute(mission) {
    return executeCommercialMission(mission);
  },
};