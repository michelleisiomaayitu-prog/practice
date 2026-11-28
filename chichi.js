// Simple JavaScript Program

// Variables
let name = "Ada";
let age = 20;
let course = "Computer Science";

// Display information
console.log("Student Name: " + name);
console.log("Age: " + age);
console.log("Course: " + course);

// Conditional statement
if (age >= 18) {
    console.log("You are eligible.");
} else {
    console.log("You are not eligible.");
}

// Function
function addNumbers(a, b) {
    return a + b;
}

console.log("Sum: " + addNumbers(10, 5));

// Array
let subjects = ["Mathematics", "English", "JavaScript"];

console.log("My Subjects:");

for (let i = 0; i < subjects.length; i++) {
    console.log(subjects[i]);
}

// Object
let student = {
    name: "Ada",
    age: 20,
    school: "Babcock University"
};

console.log(student);