// JavaScript datatypes
// datatype: Numbers
let piValue = 3.1415;
console.log("Datatype Numbers: " + piValue);
console.log("Datatype Numbers typeOf: " + typeof piValue);

// datatype: String
let myFirstJob = 'Coder';
console.log("Datatype Strings: " + myFirstJob);
console.log("Datatype Strings typeOf: " + typeof myFirstJob);

// Boolean
let javaScriptIsFun = true;
console.log("Datatype Boolean: " + javaScriptIsFun);

console.log("Datatype Boolean typeOf: " + typeof true);

console.log("Datatype Boolean of 23: " + typeof 23);

console.log("Datatype Boolean of 'Coder': " + typeof 'Coder');

// JS Dynamic Value: we have reassigned value of let javaScriptIsFun
/* 
    Current value = true,
    New Value = 'Yes!'
*/
javaScriptIsFun = 'Yes!';
console.log("Dynamic Value of javaScriptIsFun is: " + javaScriptIsFun);
console.log("Dynamic Value typeOf javaScriptIsFun is: " + typeof javaScriptIsFun);

// datatype: undefined
let year;
console.log("Datatype 'empty' variable of year: " + year);
console.log("Datatype 'empty' variable of year typeOf: " + typeof year);
// reassign
year = 1991;
console.log("New Assigned value of Year: " + year);
console.log("New Assigned value 'typeof' Year: " + typeof year);

// datatype: null
console.log("'null' Datatype Typeoff is: " + typeof null);
