// QUESTION 1: Insurance Eligibility Checker
let age = 22;
let hasLicense = false;
let hasExperience = true;

if (age >= 25 && hasLicense) {
  console.log("Eligible for premium insurance");
} else if (age >= 21 && hasLicense && hasExperience) {
  console.log("Eligible for standard insurance");
} else if (age >= 21 && hasExperience) {
  console.log("Eligible for learner's insurance");
} else {
  console.log("Not eligible for insurance");
}


//OUESTION 2: Weather and Temperature Analysis
let temperature = 35;
let isRaining = true;
let humidity = 60;

if (temperature > 35 && !isRaining) {
  console.log("Extreme heat warning");
} else if (temperature >= 30 && humidity >= 70) {
  console.log("Hot and humid weather");
} else if (temperature >= 30 && isRaining) {
  console.log("Warm and rainy weather");
} else if (temperature >= 20 || isRaining) {
  console.log("Moderate weather");
} else {
  console.log("Cold weather");
}



//QUESTION 3: Employee Salary and Performance Evaluation System
const employee = {
  name: "Daniel",
  department: "Engineering",
  monthlySalary: 250000,
  yearsOfExperience: 6,
  performanceRating: 85,
};

let bonus = 0;
let promotionStatus = "";

if (employee.performanceRating >= 90 && employee.yearsOfExperience >= 5) {
  bonus = employee.monthlySalary * 0.3;
  promotionStatus = "Promoted";
} else if (
  employee.performanceRating >= 80 &&
  employee.yearsOfExperience >= 5
) {
  bonus = employee.monthlySalary * 0.2;
  promotionStatus = "Eligible for promotion";
} else if (
  employee.performanceRating >= 80 ||
  employee.yearsOfExperience >= 5
) {
  bonus = employee.monthlySalary * 0.1;
  promotionStatus = "Under consideration";
} else if (employee.performanceRating >= 70) {
  bonus = employee.monthlySalary * 0.05;
  promotionStatus = "Performance bonus only";
} else {
  promotionStatus = "Not eligible";
}

let newSalary = employee.monthlySalary + bonus;

console.log("Employee:", employee.name);
console.log("Department:", employee.department);
console.log("Performance Rating:", employee.performanceRating);
console.log("Promotion Status:", promotionStatus);
console.log("Bonus:", bonus);
console.log("New Salary:", newSalary);

if (newSalary > 300000) {
  console.log("Salary Category: Senior Level");
} else if (newSalary >= 250000) {
  console.log("Salary Category: Mid Level");
} else {
  console.log("Salary Category: Junior Level");
}


//QUESTION 4: Online Shopping Discount System
/*
Online Shopping Discount System
An online store wants to automate how discounts are awarded to customers based on their purchase amount and membership status.

The store has the following discount policies:
- Customers who spend ₦100,000 or more and are premium members receive a 25% discount.
- Customers who spend ₦100,000 or more but are not premium members receive a 15% discount.
- Premium members who spend between ₦50,000 and ₦99,999 receive a 10% discount.
- Any customer who spends less than ₦50,000 receives no discount, regardless of membership status.
Task:
1. Create three variables: customerName, purchaseAmount, and isPremiumMember.
2. Use if...else if...else to determine the discount the customer receives.
3. Calculate the actual discount amount.
4. Calculate the final amount the customer must pay.
5. Print the customer's name, discount percentage, discount amount, and final payment amount to the terminal.
*/




//QUESTION 5: Student Grade Evaluation System
/*
Employee Salary and Performance Evaluation System
A company wants to build a simple employee evaluation system using JavaScript. Each employee has a name, department, monthly salary, years of experience, and performance rating.

The company has established the following rules for evaluating employees:
- An employee with a performance rating of 90 or above and at least 5 years of experience qualifies for a promotion and a 30% salary bonus.
- An employee with a performance rating of 80 or above but less than 5 years of experience qualifies for a 20% salary bonus.
- An employee with a performance rating between 70 and 79 qualifies for a 10% salary bonus, regardless of experience.
- An employee with a performance rating below 70 does not qualify for a bonus.
Task:

1. Create an object called employee containing the following properties:
- name
- department
- monthlySalary
- yearsOfExperience
- performanceRating
2. Use if...else if...else statements to evaluate the employee's performance.

3. Depending on the employee's evaluation:
- Display their promotion status.
- Calculate their bonus amount.
- Calculate their new monthly salary after adding the bonus.
4. Print a detailed employee report to the terminal.
*/