let students = [
  { name: "Aarav", age: 16, marks: 85 },
  { name: "Diya", age: 15, marks: 92 },
  { name: "Rohan", age: 17, marks: 78 },
  { name: "Sneha", age: 16, marks: 88 },
  { name: "Kunal", age: 15, marks: 95 }
];

let totalMarks = 0;

console.log("Student Details:");
students.forEach(student => {
  console.log(`Name: ${student.name}, Age: ${student.age}, Marks: ${student.marks}`);
  totalMarks += student.marks;
});

let averageMarks = totalMarks / students.length;
console.log(`\nClass Average Marks: ${averageMarks.toFixed(2)}`);
