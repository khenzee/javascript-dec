const student = {
    name: "John Doe",
    age: 20,
    course: "Computer Science",
}

student.level = "Undergraduate"; // adds a new property to the object
student.age = 21; // updates the value of an existing property
console.log(student); 

const { name, age, course } = student; // destructuring assignment

console.log(name); // John Doe
console.log(age); // 21
console.log(course); // Computer Science


const roles = ["student", "member", "admin"];

const [role1, role2, role3] = roles; // destructuring assignment
console.log(role1); // "student"
console.log(role2); // "member"
console.log(role3); // "admin"

const values = ["church", "school", "hospital", ...roles];
console.log(values)

import sum from "./functions.js";

console.log(sum(5, 10)); // 15