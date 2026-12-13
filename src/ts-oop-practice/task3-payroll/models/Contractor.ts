import { Department } from "../enums/Department";
import { EmployeeType } from "../enums/EmployeeType";
import { Employee } from "./EmployeeBase";

export class Contractor extends Employee {
  public readonly type = EmployeeType.Contractor;
  private readonly projectFee: number;

  constructor(
    id: number,
    name: string,
    department: Department,
    projectFee: number
  ) {
    super(id, name, department);
    if (!Number.isFinite(projectFee) || projectFee < 0) {
      throw new Error("Project fee must be a finite non-negative number");
    }
    this.projectFee = projectFee;
  }

  public override calculatePay(): number {
    return this.projectFee;
  }

  public override toReport(): string {
    return `${super.toReport()} (external)`;
  }
}
