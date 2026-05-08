const students = [
  { name: "Rohit", marks: [80, 75, 90] },
  { name: "Ambika", marks: [60, 70, 65] },
  { name: "Sneha", marks: [95, 92, 98] }
];

// Calculate average marks
students.forEach(student => {
  const total = student.marks.reduce((sum, mark) => sum + mark, 0);

  const average = total / student.marks.length;

  student.average = average;

  console.log(`\n${student.name} Average Marks: ${average}`);
});

// Find topper student
const topper = students.reduce((top, student) => {
  return student.average > top.average ? student : top;
});
console.log("\nTopper Student:");
console.log(topper.name, "-", topper.average);