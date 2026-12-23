'use strict';
// Arrys Exercise
// console.log('arrays Exercise...');

const calcAge = function(birthYear){
    return 2037 - birthYear;
}

const years = [
    1990,
    1967,
    2002,
    2010,
    2018
];

console.log(calcAge(years));    // NaN

// Now we can caculate 1st, 2nd & Last array
const age1 = calcAge(years[0]);
const age2 = calcAge(years[1]);
const age5 = calcAge(years[years.length - 1]);
console.log(age1, age2, age5);

// 
const ages = [
    calcAge(years[0]),
    calcAge(years[1]),
    calcAge(years[years.length - 1])
];
console.log(ages);
