import { Department } from "../enums/Department";
import { EmployeeType } from "../enums/EmployeeType";
import { Employee } from "./EmployeeBase";

export class PartTimeEmployee extends Employee {
  private static readonly REGULAR_HOURS_CAP = 120;
  private static readonly OVERTIME_MULTIPLIER = 1.5;

  public readonly type = EmployeeType.PartTime;
  private readonly hoursWorked: number;
  private readonly hourlyRate: number;

  constructor(
    id: number,
    name: string,
    department: Department,
    hoursWorked: number,
    hourlyRate: number
  ) {
    super(id, name, department);
    if (
      !Number.isFinite(hoursWorked) ||
      !Number.isFinite(hourlyRate) ||
      hoursWorked < 0 ||
      hourlyRate < 0
    ) {
      throw new Error("Hours worked and hourly rate must be finite non-negative numbers");
    }
    this.hoursWorked = hoursWorked;
    this.hourlyRate = hourlyRate;
  }

  public override calculatePay(): number {
    const regularHours = Math.min(
      this.hoursWorked,
      PartTimeEmployee.REGULAR_HOURS_CAP
    );
    const overtimeHours = Math.max(
      0,
      this.hoursWorked - PartTimeEmployee.REGULAR_HOURS_CAP
    );
    return (
      regularHours * this.hourlyRate +
      overtimeHours * this.hourlyRate * PartTimeEmployee.OVERTIME_MULTIPLIER
    );
  }
}
