let studentNames = ["Aarav", "Diya", "Karthik", "Meera", "Rohan"];

console.log(studentNames);

let classroomStudents = ["Neha", "Arjun", "Fatima", "Ravi", "Tanvi"];

classroomStudents.push("Kabir");
console.log(classroomStudents);


let classroomStudent = ["Neha", "Arjun", "Fatima", "Ravi", "Tanvi", "Kabir"]
let removedStudent = classroomStudent.pop();

console.log("Removed:", removedStudent); 
console.log("Updated List:", classroomStudent); 

let students = ["Laya", "Bhavin", "Zoya", "Manoj", "Ishaan"];
let uppercasedStudents = students.map(name => name.toUpperCase());

console.log(uppercasedStudents);

let studentss = ["Anaya", "Bhavin", "Amit", "Zoya", "Arjun", "Meera"];

let namesStartingWithA = studentss.filter(name => name.startsWith("A"));

console.log(namesStartingWithA);

let studen= ["Kabir", "Laya", "Zara", "Om", "Farhan"];

studen.forEach(name => {
  console.log(name);
});

let book = {
  title: "Wings of Fire",
  author: "A.P.J. Abdul Kalam",
  price: 350
};

console.log(book);

let books = {
  title: "Wings of Fire",
  author: "A.P.J. Abdul Kalam",
  price: 350
};

let keys = Object.keys(books);

console.log(keys);

let bookss = {
  title: "Wings of Fire",
  author: "A.P.J. Abdul Kalam",
  price: 350
};

let values = Object.values(bookss);

console.log(values);

let boo = {
  title: "The Alchemist",
  author: "Paulo Coelho",
  price: 299
};

boo.genre = "Fiction";

console.log(boo);

let book1 = {
  title: "Pride and Prejudice",
  author: "Jane Austen",
  price: 250,
  genre: "Romance"
};

delete book1.price;

console.log(book1);

let book2 = {
  title: "The Alchemist",
  author: "Paulo Coelho",
  price: 299
};

let publisher = {
  name: "HarperCollins",
  year: 1993
};

Object.assign(book2, publisher);

console.log(book2);


let book3 = {
  title: "To Kill a Mockingbird",
  author: "Harper Lee",
  price: 399,
  genre: "Classic"
};

let entries = Object.entries(book3);

console.log(entries);
