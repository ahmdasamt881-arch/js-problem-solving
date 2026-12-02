
// Q1
console.log("=== Q1 - Personalized Greeting ===");
var name = prompt("What is your name?");
var age = Number(prompt("How old are you?"));
var year = new Date().getFullYear() - age;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + year);

// q2
console.log("=== Q2 - Currency Converter ===");
var egp = Number(prompt("Enter amount in EGP:"));
var usd = egp / 47.22;
var eur = egp / 54.35;
var gbp = egp / 61.95;
console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");
// q3
console.log("=== Q3 - Even or Odd Checker ===");
var number = Number(prompt("Enter a number:"));
if (number % 2 === 0) {
    console.log(number + " is an even number");
} else {
    console.log(number + " is an odd number");
}

// q4
console.log("=== Q4 - Time of Day Greeting ===");
var hour = Number(prompt("Enter the hour (0-23):"));
if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}

// q5
console.log("=== Q5 - Average Score Calculator ===");

var score1 = Number(prompt("Enter score 1:"));
var score2 = Number(prompt("Enter score 2:"));
var score3 = Number(prompt("Enter score 3:"));

var average = (score1 + score2 + score3) / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}

// Q6 
console.log("=== Q6 - Simple Calculator ===");
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");

var result;
if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    result = num1 / num2;
} else {
    result = "Invalid operator";
}

console.log(num1 + " " + operator + " " + num2 + " = " + result);



// Q7 
console.log("=== Q7 - Multiplication Table ===");
var num = Number(prompt("Enter a number:"));
for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

// Q8 
console.log("=== Q8 - Even Numbers Printer ===");
for (var i = 2; i <= 10; i = i + 2) {
    console.log(i);
}

// Q9 
console.log("=== Q9 - Factorial Calculator ===");
var fact = 1;
for (var i = 1; i <= 5; i++) {
    fact = fact * i;
}
console.log(fact);

// Q10
console.log("=== Q10 - Smallest Integer Finder ===");
var n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);

// Q11 
console.log("=== Q11 - Value Swapper ===");
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// Q12 
console.log("=== Q12 - Movie Access Checker ===");
var age = Number(prompt("Enter your age:"));
var ticket = prompt("Do you have a ticket? (yes/no):");
var hasTicket = (ticket === "yes");
var access = (age >= 18) || hasTicket;
console.log("Access granted: " + access);

// Q13 
console.log("=== Q13 - Largest Number Finder ===");
var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));
if (a >= b) {
    if (a >= c) {
        console.log("Largest number is: " + a);
    } else {
        console.log("Largest number is: " + c);
    }
} else {
    if (b >= c) {
        console.log("Largest number is: " + b);
    } else {
        console.log("Largest number is: " + c);
    }
}


// Q14
console.log("=== Q14 - Salary Calculator ===");
var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regular, overtime, total;
if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
} else {
    regular = hours * rate;
    overtime = 0;
}
total = regular + overtime;
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

// Q15
console.log("=== Q15 - BMI Calculator ===");
var weight = Number(prompt("Enter weight in kg:"));
var height = Number(prompt("Enter height in meters:"));
var bmi = weight / (height * height);
var category;
if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// Q16 
console.log("=== Q16 - Shopping Cart Total ===");
var amount = Number(prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;
if (amount > 100) {
    discount = amount * 0.05;
}
var finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

// Q17 
console.log("=== Q17 - ATM Simulator ===");
var currentBalance = 500;
var operation = prompt("1: Balance, 2: Withdraw, 3: Deposit");
switch (operation) {
    case "1":
        console.log("Your balance is: $" + currentBalance);
        break;
    case "2":
        var withdraw = Number(prompt("Enter amount to withdraw:"));
        currentBalance = currentBalance - withdraw;
        console.log("Withdrew $" + withdraw + ". New balance: $" + currentBalance);
        break;
    case "3":
        var deposit = Number(prompt("Enter amount to deposit:"));
        currentBalance = currentBalance + deposit;
        console.log("Deposited $" + deposit + ". New balance: $" + currentBalance);
        break;
    default:
        console.log("Invalid operation");
}

// Q18 
console.log("=== Q18 - FizzBuzz ===");
for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// Q19
console.log("=== Q19 - Star Pattern Printer ===");
var rows = Number(prompt("Enter number of rows:"));
for (var i = 1; i <= rows; i++) {
    var line = "";
    for (var j = 1; j <= i; j++) {
        line = line + "*";
    }
    console.log(line);
}

// Q20
console.log("=== Q20 - Sum of Digits ===");
var num = prompt("Enter a number:");
var sum = 0;
for (var i = 0; i < num.length; i++) {
    sum = sum + Number(num[i]);
}
console.log("Sum of digits: " + sum);