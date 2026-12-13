import { Department } from "../enums/Department";
import { EmployeeType } from "../enums/EmployeeType";
import { Employee } from "./EmployeeBase";

export class FullTimeEmployee extends Employee {
  private static readonly TAX_RATE = 0.1;

  public readonly type = EmployeeType.FullTime;
  private readonly monthlySalary: number;
  private readonly bonus: number;

  constructor(
    id: number,
    name: string,
    department: Department,
    monthlySalary: number,
    bonus = 0
  ) {
    super(id, name, department);
    if (
      !Number.isFinite(monthlySalary) ||
      !Number.isFinite(bonus) ||
      monthlySalary < 0 ||
      bonus < 0
    ) {
      throw new Error("Monthly salary and bonus must be finite non-negative numbers");
    }
    this.monthlySalary = monthlySalary;
    this.bonus = bonus;
  }

  public override calculatePay(): number {
    const grossPay = this.monthlySalary + this.bonus;
    return grossPay * (1 - FullTimeEmployee.TAX_RATE);
  }
}
