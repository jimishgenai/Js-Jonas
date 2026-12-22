'use strict';
// function_calling_functions
const calcAge2 = function(birthYear){
    return 2037 - birthYear;
}
const age2 = calcAge2(1990);
console.log(`Function Expression Calling: ${age2}`);


// Example 1: Write arrow function
const calcAge3 = birthYear => 2037 - birthYear;
const age3 = calcAge3(1991);
console.log(`Arrow Function Calling: ${age3}`);

// Example 2: Write arrow function: (if More than 1 lin of code)
const retirementYear = birthYear => {
    const age = 2037 - birthYear;
    const retireMentAge = 65 - age;
    return retireMentAge;
}
console.log(`Retirement Age: ${retirementYear(1991)}`);
;

// Example 3: Write arrow function: (Using multiple parameters)
const retirementYear2 = (birthYear, firstName) => {
    const age = 2037 - birthYear;
    const retireMentAge = 65 - age;
    // return retireMentAge;
    return `${firstName} retires in ${retireMentAge} years`
}
console.log(`Retirement Age: ${retirementYear2(1991, 'Jonas')}`);
console.log(`Retirement Age: ${retirementYear2(1980, 'Bob')}`);
;
// O/P 
// Retirement Age: Jonas retires in 19 years
// Retirement Age: Bob retires in 8 years