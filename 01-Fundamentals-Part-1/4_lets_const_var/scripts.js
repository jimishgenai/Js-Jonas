// JavaScript let, var, const
// Using 'let'
let age = 30;
age = 45;   // we muted/re-assigning a previously created variable
console.log("Variable age '30' updated to new age: " + age);

// 'let' also count to declare 'empty variables'
let year;
year = 1990;
console.log("Empty variable 'year' updated to: " + year);

// Using 'const'
// const birthYear = 1977;
// birthYear = 1990;
// console.log("Const birth Year:" + birthYear);

/*
    Empty 'const' declaration is not legal
    example:
    const job1;
    [We got error: scripts.js:5 Variable age '30' updated to new age: 45
scripts.js:10 Empty variable 'year' updated to: 1990
scripts.js:15 Const birth Year:1977
index.html:1 Uncaught (in promise) Error: A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received
index.html:1 Uncaught (in promise) Error: A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received
]
*/

// Using 'var'
var job = 'programmer';
job = 'teacher';

lastName = 'Shah';
console.log(lastName);
