// problem 1 : print the numbers from 1 to N

let n = 7;

for (let i = 1; i <= n; i++) {
  console.log("i", i);
}

// problem 2 : print the number from n to 1 without change loop logic of previous question
for (let i = 1; i <= n; i++) {
  console.log(n - i + 1);
}

//  problem 3 :print all the even numbers from 1 to N
for (let i = 1; i < n; i++) {
  if (i % 2 === 0) {
    console.log("even", i);
  }
}

//problem 4 : sum of all numbers from 1 to N
console.time();
let num = 100000000;
let sum = 0;

for (let i = 1; i <= num; i++) {
  // sum = sum + i; // brute force solution // it takes 9 seconds to run
  sum = (num * (num + 1)) / 2; // optimized solution
}

console.log(sum);
console.timeEnd();

// Problem 5  : find the factorial of N ;
let factorial = 1;
for (let i = 1; i <= n; i++) {
  factorial = factorial * i;
}

console.log(factorial);

// problem 6 : print the sum of all even numbers from 1 to N;
let n2 = 50;

let sum2 = 0;

for (let i = 0; i <= n2; i++) {
  if (i % 2 === 0) {
    sum2 = sum2 + i;
  }
}

console.log(sum2);

// 7: print the sqaure of numbers from 1 to N
let n3 = 10;

for (let i = 1; i <= n3; i++) {
  console.log(i * i);
  // console.log(Math.pow(i, 2)); //we can aslo use this method
}

// 8 :  print the numbers from 1 to N , which are diviable by N
for (let i = 0; i <= n3; i++) {
  if (n3 % i === 0) {
    console.log(i);
  }
}

// 9 : print the all odd numbers from 1 to N
let sum4 = 0;
for (let i = 0; i < n3; i++) {
  if (i % 2 !== 0) {
    sum4 = sum4 + i;
  }
}

console.log(sum4);

// 10:  find the cube of numbers between 1 to N ;
for (let i = 1; i <= n3; i++) {
  console.log(`cube of ${i}`, i * i * i);
}

// 11:  print the numbers
let number = 20;

for (let i = 1; i <= number; i++) {
  if (Math.sqrt(i) % 2 === 0) {
    console.log(i);
  }
}
