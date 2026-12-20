// JavaScript type_conversion_coersion

// type_conversion_coersion: convert 1-type to another
/*
    user input are always a string, which we eed to convert into multiple way like string to number, number to boolean & so on... 
    ex...
    user input is birth year, which always a strings
*/
console.log('Type Conversion: manualy converts...');

const inputYear = '1991';
// conver string to number using buit-in Numbver function [Number()]
console.log(Number(inputYear), inputYear);
console.log(Number(inputYear) + 18);
console.log(Number('Jonas'));
console.log(typeof NaN);

console.log(String(23), 23);
console.log(String(23));

console.log('Type Coersion: automatically converts...');
console.log('I am ' + 23 + ' years old');
console.log('23' - '10' - 3); // Using Type Coersion o/p: 10
console.log('23' * '2'); // Using Type Coersion  o/p: 46
console.log('23' / '2'); // Using Type Coersion  o/p: 11.5

// guess the output
console.log('guess the output...');
let n = '1' + 1; // 1+1=11 with string
n = n - 1; // 11-1=10;
console.log(n);

console.log(2 + 3 + 4 + '5'); // o/p 2+3+4=9 + '1' string = 91
console.log('10' - '4' - '3' - 2 + '5');
// here js using type coersion... 
/*
    10-4=6
    6-3=3
    3-2=1
    1 + '5'=15  //5 is string 
*/


