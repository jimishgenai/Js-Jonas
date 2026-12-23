# Notes: function_calling_functions
---
1. Its added by ES6.
---
2. Its a special form of function expression that is shorter and faster to write.
---
3. ## Example-1: function_calling_functions
```Javascript
// arrow function expressions
// Write arrow function
const calcAge3 = birthYear => 2037 - birthYear;
const age3 = calcAge3(1991);
console.log(`Arrow Function Calling: ${age3}`);
```
4. usage & benefits..
    - Arrow function do not called 'this' keyword.
    - Its a Simplest form of functions
    - No need use curly braces or parathesis
    - No need to use return keyword
    - the returns happens implicitly
---
5. ## Example-2: Arrow function (if More than 1 lin of code)
```Javascript
// arrow function expressions when more than 1 line of code
// Write arrow function
// Example 2: Write arrow function
const retirementYear = birthYear => {
    const age = 2037 - birthYear;
    const retireMentAge = 65 - age;
    return retireMentAge;
}
console.log(`Retirement Age: ${retirementYear(1991)}`);
;
// O/p: Retirement Age: 19 
```
---
6. ## Example-3: Arrow function (Using multiple parameters)
```Javascript
const retirementYear2 = (birthYear, firstName) => {
    const age = 2037 - birthYear;
    const retireMentAge = 65 - age;
    // return retireMentAge;
    return `${firstName} retires in ${retireMentAge} years`
}
console.log(`Retirement Age: ${retirementYear2(1991, 'Jonas')}`);
console.log(`Retirement Age: ${retirementYear2(1980, 'Bob')}`);
;

// O/p: Retirement Info: Jonas retires in 19 years
// Retirement Age: Bob retires in 8 years
```