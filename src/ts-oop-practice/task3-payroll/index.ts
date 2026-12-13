import { Department } from "./enums/Department";
import { EmployeeType } from "./enums/EmployeeType";
import { Employee } from "./models/Employee";
import type { EmployeeData } from "./models/EmployeeData";
import { Repository } from "./repository/Repository";
import { Payroll } from "./services/Payroll";

const employeeSeed: readonly EmployeeData[] = [
  {
    type: EmployeeType.FullTime,
    id: 1,
    name: "Mona",
    department: Department.Engineering,
    monthlySalary: 25_000,
    bonus: 5_000, // (25,000 + 5,000) * 0.9 = 27,000
  },
  {
    type: EmployeeType.PartTime,
    id: 2,
    name: "Karim",
    department: Department.Sales,
    hoursWorked: 140, // 120 * 62 + 20 * 62 * 1.5 = 9,300
    hourlyRate: 62,
  },
  {
    type: EmployeeType.Contractor,
    id: 3,
    name: "Youssef",
    department: Department.Engineering,
    projectFee: 40_000,
  },
  {
    type: EmployeeType.PartTime,
    id: 4,
    name: "Nour",
    department: Department.Engineering,
    hoursWorked: 110, // 110 * 200 = 22,000
    hourlyRate: 200,
  },
  {
    type: EmployeeType.FullTime,
    id: 5,
    name: "Heba",
    department: Department.HR,
    monthlySalary: 18_000,
    bonus: 2_000, // 20,000 * 0.9 = 18,000
  },
  {
    type: EmployeeType.Contractor,
    id: 6,
    name: "Tarek",
    department: Department.Sales,
    projectFee: 12_000,
  },
  {
    type: EmployeeType.PartTime,
    id: 7,
    name: "Laila",
    department: Department.Operations,
    hoursWorked: 70, // 70 * 205 = 14,350
    hourlyRate: 205,
  },
];

const repository = new Repository<Employee>();
for (const data of employeeSeed) {
  repository.add(Employee.create(data));
}

const payroll = new Payroll(repository);

console.log("=== Task 3: Employee Payroll System ===");
// Polymorphic loop — zero if / switch checks on employee type
for (const employee of repository.getAll()) {
  console.log(employee.toReport());
}

const formatMoney = (value: number): string =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

console.log("");
console.log(`Total payroll: ${formatMoney(payroll.totalPayroll())} EGP`);

const deptBreakdown = payroll.payrollByDepartment();
const orderedDepartments: Department[] = [
  Department.Engineering,
  Department.HR,
  Department.Sales,
  Department.Operations,
];
const breakdownLine = orderedDepartments
  .map(
    (dept) =>
      `${Department[dept]}: ${(deptBreakdown.get(dept) ?? 0).toLocaleString("en-US")}`
  )
  .join(" · ");
console.log(breakdownLine);

const topEarner = payroll.highestPaid();
console.log(
  `Highest paid: ${topEarner.name} (${formatMoney(topEarner.calculatePay())} EGP)`
);

// Demonstrate overloaded Repository.find(id) and Repository.find(predicate)
const foundById = repository.find(3);
const foundByPredicate = repository.find((e) => e.name === "Mona");
console.log("");
console.log(`Lookup find(3): ${foundById?.toReport() ?? "Not found"}`);
console.log(
  `Lookup find(e => e.name === "Mona"): ${foundByPredicate?.toReport() ?? "Not found"}`
);

// Bonus: Comparable<Employee> sorting by pay
console.log("");
console.log("Sorted by pay (highest to lowest via Comparable<Employee>):");
for (const employee of payroll.sortByPay("desc")) {
  console.log(`  - ${employee.name}: ${formatMoney(employee.calculatePay())} EGP`);
}
