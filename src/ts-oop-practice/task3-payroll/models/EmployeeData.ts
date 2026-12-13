import { Department } from "../enums/Department";
import { EmployeeType } from "../enums/EmployeeType";

export interface BaseEmployeeData {
  readonly id: number;
  readonly name: string;
  readonly department: Department;
}

export interface FullTimeEmployeeData extends BaseEmployeeData {
  readonly type: EmployeeType.FullTime;
  readonly monthlySalary: number;
  readonly bonus?: number;
}

export interface PartTimeEmployeeData extends BaseEmployeeData {
  readonly type: EmployeeType.PartTime;
  readonly hoursWorked: number;
  readonly hourlyRate: number;
}

export interface ContractorData extends BaseEmployeeData {
  readonly type: EmployeeType.Contractor;
  readonly projectFee: number;
}

export type EmployeeData =
  | FullTimeEmployeeData
  | PartTimeEmployeeData
  | ContractorData;
