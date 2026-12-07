# JavaScript Backend Logic Assignments

**Level:** Beginner to Intermediate  
**Focus:** Functions, Parameters, Return Statements, Conditions, Loops, Arrays, and Objects.

## Introduction

These assignments are designed to help you develop the logical thinking required for backend development.

You will be solving problems that simulate real-world backend operations, such as user registration, authentication, banking transactions, inventory management, and e-commerce operations.

The goal is not just to write JavaScript code but to understand how to receive data, process it, validate it, apply business rules, and return appropriate results.

### Rules and Requirements

1. Every assignment must make use of functions.
2. Functions should accept parameters instead of depending on globally declared variables.
3. Use `return` whenever a function needs to return a result.
4. Use `for` loops to process arrays.
5. Use conditional statements to validate data and enforce business rules.
6. Avoid repeating the same logic in multiple places. Create reusable functions where necessary.
7. Test each function with multiple inputs, including invalid inputs.
8. Do not use JavaScript array or object methods. You are expected to solve the problems using the concepts taught in class.

---

# Assignment 1: User Registration System

### Scenario

You are building the registration logic for an application. Whenever someone wants to create an account, the application must validate their information before accepting the registration.

You are given the following user data:

```javascript
const user = {
  fullName: "John Doe",
  email: "john@gmail.com",
  password: "john12345",
  confirmPassword: "john12345",
  age: 22
};
```

### Requirements

Create a function called `registerUser()` that accepts a user object as an argument.

The function should:

1. Check if the full name is provided.
2. Check if the email is provided.
3. Check if the password contains at least 8 characters.
4. Check if the password and confirm password match.
5. Check if the user is at least 18 years old.
6. If all conditions are satisfied, return a successful registration message.
7. If any condition fails, return an appropriate error message.

**Additional Challenge:** Test the function with at least four different user objects.

---

# Assignment 2: User Login and Authentication

### Scenario

A website has registered users. You need to implement the logic responsible for checking whether someone can log in.

You are given the following registered users:

```javascript
const users = [
  {
    id: 1,
    email: "john@gmail.com",
    password: "john123",
    isActive: true
  },
  {
    id: 2,
    email: "mary@gmail.com",
    password: "mary456",
    isActive: false
  },
  {
    id: 3,
    email: "peter@gmail.com",
    password: "peter789",
    isActive: true
  }
];
```

A user attempts to log in with:

```javascript
const loginDetails = {
  email: "mary@gmail.com",
  password: "mary456"
};
```

### Requirements

Create a function called `loginUser()` that accepts the users array and login details.

The function should:

1. Loop through the registered users.
2. Check whether the supplied email matches a registered email.
3. If the email is not found, return `"Account does not exist"`.
4. If the email exists, check whether the password matches.
5. If the password is incorrect, return `"Incorrect password"`.
6. Check whether the account is active.
7. If the account is inactive, return `"Account has been deactivated"`.
8. If everything is correct, return a successful login message containing the user's ID.

**Additional Challenge:** Test with different login credentials, including incorrect passwords, nonexistent emails, and deactivated accounts.

---

# Assignment 3: E-commerce Shopping Cart

### Scenario

You are building the backend logic for an online store. Customers can add products to their shopping cart, and the system must calculate how much they are expected to pay.

Available products:

```javascript
const products = [
  { id: 1, name: "Laptop", price: 450000, stock: 5 },
  { id: 2, name: "Mouse", price: 12000, stock: 20 },
  { id: 3, name: "Keyboard", price: 25000, stock: 10 },
  { id: 4, name: "Monitor", price: 180000, stock: 3 }
];
```

Customer's cart:

```javascript
const cart = [
  { productId: 1, quantity: 1 },
  { productId: 2, quantity: 2 },
  { productId: 4, quantity: 1 }
];
```

### Requirements

Create a function called `calculateCartTotal()` that accepts the products array and cart array.

The function should:

1. Loop through every item in the cart.
2. Find the corresponding product in the products array using another loop.
3. Check whether the requested quantity is available in stock.
4. Calculate the total price of each item.
5. Calculate the grand total of all items.
6. Return the grand total.

If a product does not exist or the requested quantity exceeds available stock, return an appropriate error message.

**Additional Challenge:** Apply a 10% discount if the cart total exceeds ₦500,000.

---

# Assignment 4: Bank Account Management System

### Scenario

You have been hired to build the basic transaction logic for a banking application.

A customer has the following account:

```javascript
const account = {
  accountNumber: "1234567890",
  accountName: "John Doe",
  balance: 250000,
  isActive: true
};
```

### Requirements

Create the following functions:

### 1. `checkBalance(account)`

- Accept an account object.
- Return the customer's account balance.
- If the account is inactive, return an appropriate message.

### 2. `depositMoney(account, amount)`

- Accept an account object and deposit amount.
- Check whether the account is active.
- Check that the deposit amount is greater than zero.
- Add the amount to the existing balance.
- Return the updated balance.

### 3. `withdrawMoney(account, amount)`

- Accept an account object and withdrawal amount.
- Check whether the account is active.
- Ensure the withdrawal amount is greater than zero.
- Ensure the customer has sufficient funds.
- Deduct the amount from the balance.
- Return the updated balance.

### Additional Challenge: Money Transfer

Create a fourth function called `transferMoney()` that transfers money from one account to another.

The function should:

1. Accept the sender's account, receiver's account, and transfer amount.
2. Validate both accounts.
3. Ensure both accounts are active.
4. Ensure the transfer amount is greater than zero.
5. Ensure the sender has sufficient funds.
6. Deduct the amount from the sender's account.
7. Add the amount to the receiver's account.
8. Return an appropriate transaction response.

Make sure the transfer does not happen if any validation fails.

---

# Assignment 5: School Result Management System

### Scenario

A school wants to automate the process of calculating students' academic performance.

You are given the following students:

```javascript
const students = [
  {
    name: "John",
    scores: [75, 80, 65, 90]
  },
  {
    name: "Mary",
    scores: [45, 55, 60, 50]
  },
  {
    name: "Peter",
    scores: [90, 85, 95, 88]
  }
];
```

### Requirements

Create the following functions:

### 1. `calculateAverage(scores)`

- Accept an array of scores.
- Use a loop to calculate the total.
- Calculate and return the average.

### 2. `getGrade(average)`

Use these grading rules:

| Average | Grade |
|---|---|
| 70–100 | A |
| 60–69 | B |
| 50–59 | C |
| 45–49 | D |
| Below 45 | F |

### 3. `generateStudentReport(students)`

- Accept the students array.
- Loop through all students.
- Calculate each student's average.
- Determine their grade.
- Generate a report containing their name, average, and grade.

**Additional Challenge:** Determine the student with the highest average without using array methods.

---

# Assignment 6: Inventory Management System

### Scenario

A business wants to keep track of its products and inventory. You are responsible for implementing the basic inventory logic.

Available inventory:

```javascript
const inventory = [
  { id: 1, name: "Rice", price: 85000, quantity: 20 },
  { id: 2, name: "Beans", price: 45000, quantity: 10 },
  { id: 3, name: "Vegetable Oil", price: 60000, quantity: 5 }
];
```

### Requirements

Create the following functions:

### 1. `getAllProducts(inventory)`

Returns all available products.

### 2. `getProductById(inventory, id)`

Returns a particular product using its ID. If the product does not exist, return an appropriate message.

### 3. `addProduct(inventory, product)`

Adds a new product to the inventory.

Before adding the product, check that another product with the same ID does not already exist.

### 4. `updateProductQuantity(inventory, id, quantity)`

Updates the quantity of an existing product.

Check that the product exists and that the new quantity is not negative.

### 5. `deleteProduct(inventory, id)`

Removes a product from the inventory.

### 6. `calculateInventoryValue(inventory)`

Calculates the total monetary value of all products in stock.

**Additional Challenge:** Implement a function called `getLowStockProducts()` that returns products with a quantity below 5.

**Important:** Since you haven't learned array methods, use loops to find, update, and remove items. You may use index-based assignments and array `length` where necessary.

---

# Final Instructions

These assignments are intended to test your understanding of functions, parameters, return values, loops, arrays, objects, and conditional statements.

Do not focus on writing the shortest code. Focus on writing code that is readable, reusable, and logically correct.

For every assignment:

- Break the problem into smaller tasks.
- Identify the functions you need.
- Determine what data each function should receive.
- Determine what each function should return.
- Handle possible errors and invalid inputs.
- Test your solution with different scenarios.

**Remember:** The goal is to develop the problem-solving skills required to build real backend applications. You are not just writing JavaScript exercises; you are implementing the logic behind actual software systems.


# Additional JavaScript Backend Logic Assignments

**Level:** Intermediate  
**Focus:** Functions, Arrays, Objects, Array Methods, String Methods, Destructuring, Loops, and Conditional Statements.

## Assignment 7: Customer Management System

### Scenario

You are building a customer management system for an e-commerce application. The application stores customer information and needs to process, search, and organize customer records.

You are provided with the following customer data:

```javascript
const customers = [
  {
    id: 1,
    fullName: "John Doe",
    email: "JOHN@GMAIL.COM",
    city: "Lagos",
    isActive: true,
    totalSpent: 250000
  },
  {
    id: 2,
    fullName: "Mary Johnson",
    email: "mary@gmail.com",
    city: "Abuja",
    isActive: false,
    totalSpent: 150000
  },
  {
    id: 3,
    fullName: "Peter Williams",
    email: "peter@yahoo.com",
    city: "Lagos",
    isActive: true,
    totalSpent: 450000
  },
  {
    id: 4,
    fullName: "Sarah James",
    email: "SARAH@GMAIL.COM",
    city: "Port Harcourt",
    isActive: true,
    totalSpent: 80000
  },
  {
    id: 5,
    fullName: "David Brown",
    email: "david@gmail.com",
    city: "Abuja",
    isActive: false,
    totalSpent: 300000
  }
];
```

### Requirements

Create the following functions:

**1. `getActiveCustomers(customers)`**

- Return only customers whose accounts are active.
- Use an appropriate array method.

**2. `findCustomerByEmail(customers, email)`**

- Accept a customer's email address.
- Find and return the customer with that email.
- Ensure the email comparison is case-insensitive.
- Return an appropriate message if the customer does not exist.

**3. `getCustomersByCity(customers, city)`**

- Return all customers belonging to a particular city.
- The city comparison should be case-insensitive.

**4. `getCustomerNames(customers)`**

- Return an array containing only the full names of all customers.
- Use destructuring where appropriate.

**5. `calculateTotalCustomerSpending(customers)`**

- Calculate and return the combined amount spent by all customers.

**6. `getTopSpendingCustomers(customers)`**

- Return customers whose total spending is at least ₦200,000.

### Additional Challenge

Create a function called `generateCustomerReport(customers)` that returns a report containing:

- Total number of customers.
- Number of active customers.
- Number of inactive customers.
- Total customer spending.
- Number of customers from Lagos.

---

## Assignment 8: Order Processing and Management System

### Scenario

You are building the order management logic for an online shopping application.

Whenever customers place orders, the backend needs to calculate order totals, validate order information, and track the status of each order.

You are provided with the following order records:

```javascript
const orders = [
  {
    id: 101,
    customerName: "John Doe",
    customerEmail: "john@gmail.com",
    status: "delivered",
    items: [
      { name: "Laptop", price: 450000, quantity: 1 },
      { name: "Mouse", price: 12000, quantity: 2 }
    ]
  },
  {
    id: 102,
    customerName: "Mary Johnson",
    customerEmail: "mary@gmail.com",
    status: "pending",
    items: [
      { name: "Keyboard", price: 25000, quantity: 1 },
      { name: "Monitor", price: 180000, quantity: 1 }
    ]
  },
  {
    id: 103,
    customerName: "Peter Williams",
    customerEmail: "peter@yahoo.com",
    status: "cancelled",
    items: [
      { name: "Phone", price: 300000, quantity: 1 }
    ]
  },
  {
    id: 104,
    customerName: "Sarah James",
    customerEmail: "sarah@gmail.com",
    status: "processing",
    items: [
      { name: "Tablet", price: 200000, quantity: 2 }
    ]
  }
];
```

### Requirements

Create the following functions:

**1. `getOrdersByStatus(orders, status)`**

- Return all orders with a particular status.
- The status comparison should be case-insensitive.

**2. `findOrderById(orders, orderId)`**

- Find an order using its ID.
- Return the order if found.
- Return an appropriate message if it does not exist.

**3. `calculateOrderTotal(order)`**

- Accept a single order object.
- Calculate the total cost of all items in that order.
- Consider both price and quantity.

**4. `getCustomerOrders(orders, email)`**

- Return all orders belonging to a particular customer.
- Email comparison should be case-insensitive.

**5. `getAllOrderedProducts(orders)`**

- Return a list containing the names of all products appearing in all orders.

**6. `calculateTotalRevenue(orders)`**

- Calculate the total revenue from successfully delivered orders only.

**7. `getOrderSummary(orders)`**

- Return the total number of orders.
- Return the number of pending orders.
- Return the number of processing orders.
- Return the number of delivered orders.
- Return the number of cancelled orders.

### Additional Challenge

Create a function called `generateInvoice(order)` that generates an invoice containing:

- Order ID.
- Customer name.
- Customer email.
- List of purchased products.
- Quantity of each product.
- Total cost of each product.
- Grand total.

Use destructuring when accessing object properties.

---

## Assignment 9: API Request Validation System

### Scenario

You are building the backend validation logic for an application that receives user information through API requests.

Before accepting a request, the backend must inspect the submitted data and ensure that it meets the application's requirements.

You are provided with the following request data:

```javascript
const requests = [
  {
    id: 1,
    method: "POST",
    endpoint: "/api/users",
    body: {
      fullName: "John Doe",
      email: "john@gmail.com",
      age: 25
    }
  },
  {
    id: 2,
    method: "POST",
    endpoint: "/api/users",
    body: {
      fullName: "Mary Johnson",
      email: "mary@gmail.com",
      age: 16
    }
  },
  {
    id: 3,
    method: "POST",
    endpoint: "/api/users",
    body: {
      fullName: "",
      email: "peter@gmail.com",
      age: 30
    }
  },
  {
    id: 4,
    method: "GET",
    endpoint: "/api/products",
    body: null
  },
  {
    id: 5,
    method: "POST",
    endpoint: "/api/users",
    body: {
      fullName: "Sarah James",
      email: "invalid-email",
      age: 22
    }
  }
];
```

### Requirements

Create the following functions:

**1. `validateEmail(email)`**

- Check whether an email contains the `@` symbol.
- Check whether it contains a domain extension such as `.com`.
- Return `true` if the email passes the checks and `false` otherwise.

**2. `validateUserData(user)`**

- Check whether the full name is provided.
- Check whether the email is valid using `validateEmail()`.
- Check whether the user is at least 18 years old.
- Return an appropriate validation response.

**3. `validateRequest(request)`**

- Check whether the request method is supported.
- For this assignment, only accept `GET` and `POST`.
- Check whether the endpoint is provided.
- If the method is `POST` and the endpoint is `/api/users`, validate the request body using `validateUserData()`.
- A `GET` request does not require a request body.
- Return an appropriate response indicating whether the request is valid.

**4. `processRequests(requests)`**

- Loop through all the requests.
- Validate each request.
- Generate a response for every request.
- Each response should contain the request ID, validation status, and an appropriate message.

### Additional Challenge

Extend the validation system to support the following:

- `PUT` requests for updating existing users.
- `DELETE` requests for deleting users.
- Reject requests with unsupported HTTP methods.
- Generate a summary containing the total number of requests, successful requests, and failed requests.

---

# Submission Requirements

For each assignment:

1. Write all required functions.
2. Test each function with different inputs.
3. Handle invalid inputs appropriately.
4. Use array and string methods where necessary.
5. Use destructuring when accessing object properties.
6. Avoid writing all your logic inside one function. Break your solution into smaller, reusable functions.

**Important:** Do not hardcode the expected results. Your functions should work with different arrays, objects, and arguments, not just the sample data provided.

The goal is to demonstrate that you can write reusable JavaScript functions that process and validate application data, just like backend systems do.