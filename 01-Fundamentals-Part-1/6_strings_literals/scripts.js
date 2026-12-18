// JavaScript Strings & Literals

// String
const firstName = 'James';
const job = 'Teacher';
const birthYear = 1991;
const year = 2037;

const jonas = "I'm " + firstName + ", a " + (year - birthYear) + ' years old ' + job;
// (year - birthYear) is called Type coersion;

console.log(jonas);

// literals
/**
 * we can write a string in more normal way & basically insert the variables directly into the string & they were simply replaced.
 * 1-literal can assemble multiple places into one final string
 */
/* 
    using backticks is a templat string
    we write a javascript in a template string coz single or double quotes are wont works
*/
console.log(`Using Literals...`);
const jonasNew = `I'm ${firstName}, a ${year - birthYear}, years old ${job}`;
console.log(jonasNew);

console.log(`Using Literals with multilines Strings...`);
console.log(`Using Literals with \n\
multilines \n\
Strings...`);

console.log(`Using Literals with
multilines
Strings...`);
