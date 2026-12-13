import { EmployeeType } from "../enums/EmployeeType";
import { Contractor } from "./Contractor";
import { Employee, REGISTER_FACTORY } from "./EmployeeBase";
import type { EmployeeData } from "./EmployeeData";
import { FullTimeEmployee } from "./FullTimeEmployee";
import { PartTimeEmployee } from "./PartTimeEmployee";

Employee[REGISTER_FACTORY]((data: EmployeeData): Employee => {
  switch (data.type) {
    case EmployeeType.FullTime:
      return new FullTimeEmployee(
        data.id,
        data.name,
        data.department,
        data.monthlySalary,
        data.bonus ?? 0
      );
    case EmployeeType.PartTime:
      return new PartTimeEmployee(
        data.id,
        data.name,
        data.department,
        data.hoursWorked,
        data.hourlyRate
      );
    case EmployeeType.Contractor:
      return new Contractor(
        data.id,
        data.name,
        data.department,
        data.projectFee
      );
  }
});

export { Employee };
