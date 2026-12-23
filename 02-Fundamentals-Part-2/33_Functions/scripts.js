// All functions
console.log(`Example 1: Simple Basic Function...`);
const isName = 'Jonas';

function logger() {
    console.log(`My name is ${isName}`);
}
logger();

// Parametized Function
console.log(`Example 2: Parametized Function Function...`);
function fruiteProcessor(apples, oranges){
    console.log(apples, oranges);
    const juices = `juices with ${apples} and ${oranges}`;
    
    return juices;
}
const fruiteJuices = fruiteProcessor(2, 4);
console.log(fruiteJuices);

// Function Declarations
// Method 1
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

// Method 2
console.log('Method 2 [Function Expression]: Write function without name...assign with const varName =  function(){...}');

const isCalcAge2 = function(isBirthYear){
    return 2026 - isBirthYear;
}
const isAge2 = isCalcAge2(1977);
console.log(`${isAge1}; Best Way to write function using Function Expressions...${isAge2}`);

console.log(`Method-1: Function Declaration Result isAge1: ${isAge1}; Method-2: Function Expression Result isAge2: ${isAge2}`);