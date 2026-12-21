'use strict';
// 2nd Method functions() in JavaScript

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
const appleJuice = fruitProcessor(`Apple Juice ${5},`, `Orange Juice ${0}`);

const appleOrangeJuice = fruitProcessor(2, 4)
console.log(`${appleOrangeJuice}`);
