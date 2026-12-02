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

let customerName = "John Doe";
let purchaseAmount = 70000;
let isPremiumMember = false;

let discountPercentage = 0;

if(purchaseAmount >= 100000 && isPremiumMember) {
    discountPercentage = 25;
} else if(purchaseAmount >= 100000 && !isPremiumMember) {
    discountPercentage = 15;
} else if(purchaseAmount >= 50000 && purchaseAmount < 100000 && isPremiumMember) {
    discountPercentage = 10;
} else {
    discountPercentage = 0;
}

let discountAmount = (purchaseAmount * discountPercentage) / 100;
let finalAmount = purchaseAmount - discountAmount;

// console.log("Customer Name:", customerName);
// console.log("Purchase Amount: ₦" + purchaseAmount);
// console.log("Discount Percentage:", discountPercentage + "%");
// console.log("Discount Amount: ₦" + discountAmount);
// console.log(`Final Payment Amount: ₦${finalAmount}`);

let text = "hello"+ " " + customerName
let text2 = `hello ${customerName} how are you doing today?`

console.log(text)
console.log(text2)