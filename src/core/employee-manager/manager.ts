import { employees } from "./registry";

export function getEmployee(role: string) {
  return employees.find(
    (employee) => employee.role === role
  );
}