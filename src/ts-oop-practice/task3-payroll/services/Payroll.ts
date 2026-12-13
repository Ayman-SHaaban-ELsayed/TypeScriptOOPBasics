import { Department } from "../enums/Department";
import { Employee } from "../models/Employee";
import { Repository } from "../repository/Repository";

export class Payroll {
  private static readonly ALL_DEPARTMENTS: readonly Department[] = [
    Department.Engineering,
    Department.HR,
    Department.Sales,
    Department.Operations,
  ];

  constructor(private readonly repository: Repository<Employee>) {}

  public totalPayroll(): number {
    return this.repository
      .getAll()
      .reduce((total, employee) => total + employee.calculatePay(), 0);
  }

  public payrollByDepartment(): Map<Department, number> {
    const totals = new Map<Department, number>();
    for (const department of Payroll.ALL_DEPARTMENTS) {
      totals.set(department, 0);
    }
    for (const employee of this.repository.getAll()) {
      const current = totals.get(employee.department) ?? 0;
      totals.set(employee.department, current + employee.calculatePay());
    }
    return totals;
  }

  public highestPaid(): Employee {
    const employees = this.repository.getAll();
    if (employees.length === 0) {
      throw new Error(
        "Cannot determine highest paid employee: payroll repository is empty"
      );
    }
    return employees.reduce((highest, current) =>
      current.compareTo(highest) > 0 ? current : highest
    );
  }

  public sortByPay(order: "asc" | "desc" = "asc"): Employee[] {
    return this.repository
      .getAll()
      .sort((a, b) => (order === "asc" ? a.compareTo(b) : b.compareTo(a)));
  }
}
