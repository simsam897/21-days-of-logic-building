// print the maximum number into three numbers

function findMax(a, b, c) {
  let max;
  if (a >= b && a >= c) {
    max = a;
  } else if (b >= a && b >= c) {
    max = b;
  } else {
    max = c;
  }

  return max;
}

console.log(findMax(3, 5, 5));

// or

let x = Math.max(17, 11, 18);

console.log(x);

// check number is positive , negative or zero

function checkNum(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "zero";
  }
}

console.log(checkNum(-5));

// Caluute the electricity bill

function calculateBill(unit) {
  let bill = 0;
  if (unit <= 100) {
    bill = unit * 5;
  } else if (unit <= 200) {
    bill = unit * 5 + (unit - 100) * 7;
  } else if (unit <= 300) {
    bill = unit * 5 + unit * 7 + (unit - 200) * 10;
  } else {
    bill = unit * 5 + unit * 7 + unit * 10 + (unit - 300) * 12;
  }

  return bill;
}

console.log(calculateBill(200));

// check alphabet is vowel or consonent
let alpha = "i";
let alphaLower = alpha.toLowerCase();
if (
  alphaLower === "a" ||
  alphaLower === "e" ||
  alphaLower === "i" ||
  alphaLower === "o" ||
  alphaLower === "u"
) {
  console.log(" alphabet is vowel");
} else {
  console.log(" alphabet  is  consonent");
}

// check year is leap or not
function leap(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("year is leap");
  } else {
    console.log("year is not leap");
  }
}

leap(2024);
// check the charachter is lowercase , digit , uppercase or specail case
function checkChar(char) {
  if (/[a-z]/.test(char)) {
    console.log("lowercase");
  } else if (/[A-Z]/.test(char)) {
    console.log(" char is uppercase");
  } else if (/[0-9]/.test(char)) {
    console.log("char is digit");
  } else if (/[^a-zA-Z0-9]/.test(char)) {
    console.log("specail char");
  }
}

checkChar("#");



// check income tax
function claculteTax(income) {
  let tax = 0;
  if (income <= 250000) {
    tax = 0;
  } else if (income <= 500000) {
    tax = ((income - 250000) * 5) / 100;
  } else if (income <= 1000000) {
    tax = ((income - 500000) * 20) / 100;
  } else if (income > 1000000) {
    tax = ((income - 1000000) * 30) / 100;
  }
  return tax;
}

console.log(claculteTax(1000000));
