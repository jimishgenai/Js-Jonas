'use strict';
// Parameterized functions
/*console.log('Parameterized functions in JavaScript');
function fruitProcessor(apple, oranges){
    console.log(apple, oranges);

    const juice = `Juice with Apple ${apple} & Oranges ${oranges}`;
    return juice;
}

fruitProcessor(5, 0);

const isJuices = fruitProcessor(`Apple Juice, Orange Juice`);
console.log(`calling by Declaring Variables: Juice called isJuices: ${isJuices}`);
console.log(`calling by without Variables: Juice called Apple Juice: ${fruitProcessor(5, 0)}`);
*/

// functions() Declarations in JavaScript
console.log('Method 1 [Function Declaration]: in JavaScript');

console.log('Method 1: Using Parameter');
function isCalcAge1(isBirthYear){
    // const isAge = 2037 - isBirthYear;
    // return isAge;
    return 2037 - isBirthYear;
    // OR
    // return 2037 - isBirthYear;
}
const isAge1 = isCalcAge1(1991);
console.log(`Calculated age is: ${isAge1}`);

console.log('Method 2 [Function Expression]: Write function without name...assign with const varName =  function(){...}');

const isCalcAge2 = function(isBirthYear){
    return 2026 - isBirthYear;
}
const isAge2 = isCalcAge2(1977);
console.log(`${isAge1}; Best Way to write function using Function Expressions...${isAge2}`);

console.log(`Method-1: Function Declaration Result isAge1: ${isAge1}; Method-2: Function Expression Result isAge2: ${isAge2}`);