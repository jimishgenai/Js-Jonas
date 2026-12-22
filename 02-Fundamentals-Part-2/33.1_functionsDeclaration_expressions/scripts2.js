'use strict';
// Functions decorations vs function expressions
/*
    1. Function decoration is gettinng 'call before they are define the code'
*/
// Example function decoration
function calcAge1(birthYear){
    return 2037 - birthYear;
}
const age1 = calcAge1(1991);

console.log(`Function Decoration callings 'calcAge1': ${calcAge1(1991)}`);
// O/P: 46

// Function Expressions (prefer...best practice)
const calcAge2 = function(birthYear){
    return 2037 - birthYear;
}
console.log(`Function Decoration callings 'calcAge2': ${calcAge1(1990)}`);
// O/P: 47