import { Department } from "../enums/Department";
import { EmployeeType } from "../enums/EmployeeType";
import type { Comparable } from "../interfaces/Comparable";
import type { Entity } from "../interfaces/Entity";
import type { Payable } from "../interfaces/Payable";
import type { Printable } from "../interfaces/Printable";
import type { EmployeeData } from "./EmployeeData";

export type EmployeeFactory = (data: EmployeeData) => Employee;

export const REGISTER_FACTORY: unique symbol = Symbol("RegisterEmployeeFactory");

export abstract class Employee
  implements Entity, Payable, Printable, Comparable<Employee>
{
  private static factory: EmployeeFactory | null = null;

  public abstract readonly type: EmployeeType;

  constructor(
    public readonly id: number,
    public name: string,
    public department: Department
  ) {}

  public abstract calculatePay(): number;

  public toReport(): string {
    const departmentName = Department[this.department];
    const formattedPay = this.calculatePay().toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${this.id} | ${this.name} | ${departmentName} | ${formattedPay} EGP`;
  }

  public compareTo(other: Employee): number {
    return this.calculatePay() - other.calculatePay();
  }

  public static [REGISTER_FACTORY](factory: EmployeeFactory): void {
    Employee.factory = factory;
  }

  public static create(data: EmployeeData): Employee {
    if (!Employee.factory) {
      throw new Error("Employee factory has not been initialized");
    }
    return Employee.factory(data);
  }
}
