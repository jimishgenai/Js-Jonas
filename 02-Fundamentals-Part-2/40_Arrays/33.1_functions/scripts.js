'use strict';
// Arrys in JavaScript
// Example 1: simple arrays
/*
const friend1 = 'Michael';
const friend2 = 'Steven';
const friend3 = 'Peter';
*/

// create array Method 1: using '[]...literal syntax'
const friends = [
    'Michael',          // 0
    'Steven',          // 1
    'Peter'          // 2
];
console.log(friends);
console.log(friends[0]); // array starts from '0' number....o/p: Michael
console.log(friends[1]); // array starts from '1' number....o/p: Steven
console.log(friends[2]); // array starts from '2' number....o/p: Peter

// Actual element number of actual array
console.log(friends.length);    // gives total numbers of elements insde array  i.e 3
console.log(friends[friends.length - 1]);    // using expressions, gives last element i.e 2(Peter)

// Mutate/replace the array element with New in the same way i.e replace 'Peter' with 'Jay'
friends[2] = 'Jay';
console.log(friends);

// array holds mutiple other arrays values with the different arrays types with same time
const firstName = 'Jonas';
const isJonas = [
    // 'Jonas',
    firstName,  //holds variable value
    'Michael',
    2037 - 1991,
    'Teacher',
    friends     //holds Friends array value
];
console.log(isJonas);
console.log(isJonas.length);


// create array Method 2: Using 'new Array()' function using 'new' keyword
const years = new Array(1991, 1984, 2008, 2020);
console.log('Array numbers Length: ', years.length);

