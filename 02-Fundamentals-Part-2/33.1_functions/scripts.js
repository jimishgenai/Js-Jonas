'use strict';
// functions() in JavaScript

// Example 1: simple function
const isName = 'Jonas';

function logger() {
    console.log(`My name is ${isName}`);
}

// calling/running/invoking the function
logger();

// Example 2: using parametres
function fruitProcessor(apples, oranges) {
    console.log(apples, oranges);

    // build values to the juice string
    const juice = `Juice with ${apples} apples and ${oranges} oranges`;

    // Return values from the function
    return juice;
}

// need top specify the values of parametrize variables of the fruits name, when we calling function
// passing 'number' values
fruitProcessor(5, 0);

// result of calling function will be juice value that was just returned
// and than we saved that value into 'appleJuice' variable & we logged that value into console 
const appleJuice = fruitProcessor(`Apple Juice,`, `Orange Juice`);
console.log(`log with declaring variable called 'appleJuice': ${appleJuice}`);

// we can also log the value into log without declaring variable
console.log(`log without declaring variable: { fruitProcessor(5, 0) }`);

// Convert a string into number using Number(), we we can use into function, & the function is executing via return the string into Number
// Number() is an inbuilt Js function
// Number('23');
const myNum = Number('23');
console.log(myNum);