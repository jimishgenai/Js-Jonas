# Notes: Functions Declarations & Expressions
===
1. Functions actually are values (i.e string, number, boolean values).
2. Its not a type...like string, number but its onlty value. A value which we can store in a variable.
3. we can reuse function with different input value & then get different output. for this, We should call a function atleast once.
4. Not all functions needs to return something
5. Not all functions needs to accept paramters like 'function fruitProcessor(apples, oranges)' example
6. simple function we can only use when there is a block of code that we want to use again and again.

7. Prefer function expressions for javascript best practices... coz its creates a nice straight forward structure...in js programming
    - const calcAge2 = function(birthYear){
    -    return 2037 - birthYear;
    - }
    - console.log(`Function Decoration callings 'calcAge2': ${calcAge1(1990)}`);
---