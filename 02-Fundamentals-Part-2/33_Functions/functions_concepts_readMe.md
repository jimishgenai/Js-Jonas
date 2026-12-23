# Notes: What we learned about all types of functions
1. **All Functions Brush-Up**
```Javascript
// Basic Functions
const yearUntilRetirement = function (firstName, birthYear) => {
    const age = 2037 - birthYear;
    const retirement = 65 - age;

    // returen retirement;
    return `${firstName} retires in ${retirement} years`;
}
```
```Javascript
// Parametized Function
console.log(`1) Example 1: Parametized Function Function...`);
function fruiteProcessor(apples, oranges){
    console.log(apples, oranges);
    const juices = `juices with ${apples} and ${oranges}`;
    
    return juices;
}
const fruiteJuices = fruiteProcessor(2, 4);
console.log(fruiteJuices);
```
```Javascript
// Function Declarations
// Method 1: Using Parameter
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

// Method 2: rite function without name
console.log('Method 2 [Function Expression]: Write function without name...assign with const varName =  function(){...}');

const isCalcAge2 = function(isBirthYear){
    return 2026 - isBirthYear;
}
const isAge2 = isCalcAge2(1977);
console.log(`${isAge1}; Best Way to write function using Function Expressions...${isAge2}`);

console.log(`Method-1: Function Declaration Result isAge1: ${isAge1}; Method-2: Function Expression Result isAge2: ${isAge2}`);
```

```Javascript
// Function Expressions (prefer...best practice)
console.log('Function Expression: Write function without name...assign with const varName =  function(){...}');
const calcAge2 = function(birthYear){
    return 2037 - birthYear;
}
console.log(`Function Decoration callings 'calcAge2': ${calcAge1(1990)}`);
```
```Javascript
// Function Expressions (prefer...best practice)
const calcAge2 = function(birthYear){
    return 2037 - birthYear;
}
console.log(`Function Decoration callings 'calcAge2': ${calcAge1(1990)}`);
```

```Javascript
// Arrow Functions
console.log('Arrow Function Example 1');
const calcAge2 = function(birthYear){
    return 2037 - birthYear;
}
const age2 = calcAge2(1990);
console.log(`Function Expression Calling: ${age2}`);
```

```Javascript
// Arrow Functions
console.log('Arrow Function Example 2');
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
```

```Javascript
// Arrow Functions
console.log(`Arrow Function Example 2: Write arrow function: (Using multiple parameters)`);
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
```