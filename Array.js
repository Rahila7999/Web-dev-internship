const employees = [
  { id: 1, name: "Riya", salary: 25000 },
  { id: 2, name: "Ajay", salary: 40000 },
  { id: 3, name: "Sneha", salary: 30000 },
  { id: 4, name: "Priya", salary: 28000 }
];

// Print all employee names
console.log("Employee Names:");
employees.forEach(emp => {
  console.log(emp.name);
});

const highSalaryEmployees = employees.filter(emp => emp.salary > 30000);
console.log("\nEmployees with salary > 30000:");
console.log(highSalaryEmployees);

// Find one employee by id
const employeeById = employees.find(emp => emp.id === 2);

console.log("\nEmployee with ID 2:");
console.log(employeeById);
