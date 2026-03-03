// Task 1

let name1 = "Bhuvanesh";
let age = 25;
let city = "Tiruvannamalai";

console.log("My name is " + name1 +".");
console.log("I am " + age +" years old.");
console.log("I am from " + city +".");

// Task 2

let username = prompt("Enter your Name:");
alert("Welcome " + username );
let learnjS = confirm("Do you want to learn JavaScript?");
if (learnjS) {
    alert("Great Choice!")
}
else {
    alert("No Problem!")
}

// Task 3

let str = "Hello";
let num = 100;
let boolean = true;
let undef;
let nullvalue = null;

console.log("Value: ", str, " | Type: ", typeof (str));
console.log("Value: ", num, " | Type: ", typeof num);
console.log("Value: ", boolean, " | Type: ", typeof boolean);
console.log("Value: ", undef, " | Type: ", typeof undef);
console.log("Value: ", nullvalue, " | Type: ", typeof nullvalue);

// Task 4

let colors = ["Green", "Blue", "Yellow", "Pink", "Orange", "Violet"];

console.log("First color:", colors[0]);
console.log("Last color:", colors[colors.length - 1]);
console.log("Total number of colors:", colors.length);
 
for (let i = 0; i < colors.length; i++) {
  console.log("Color at index", i, ":", colors[i]);
}

// Task 5

let subjects = ["English", "Tamil", "Maths", "Science", "Computer"];
let index = prompt("Enter an index number (0 to 4):");
 
if (index >= 0 && index < subjects.length) {
  console.log("Selected subject:", subjects[index]);
} else {
  console.log("Invalid index!");
}

//Task 6

let student = {
    name: "Bhuvanesh",
    age: 25,
    course: "Java Full Stack Development",
    skills: ["HTML", "CSS", "JavaScript"]
};

console.log("Student Name:", student.name);
console.log("Second Skill:", student.skills[1]);
console.log("Course Name:", student.course);

//Task 7

let product = {
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    inStock: true
};

console.log("Product Name:", product.name);
console.log("Price:", product.price);

if (product.inStock) {
    console.log("Available: Yes");
} 
else {
    console.log("Out of Stock");
}

// Task 8

let fruits = {
    tropical: ["mango", "pineapple"],
    berries: ["strawberry", "blueberry"],
    citrus: ["orange", "lemon"]
};

console.log(fruits.berries[1]);
console.log(fruits.tropical[0]);
console.log(fruits.citrus[1]);
console.log("Total categories:", Object.keys(fruits).length);