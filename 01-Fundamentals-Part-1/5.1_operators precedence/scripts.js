// JavaScript operators Precedence of different operators
// [https://atos.udemy.com/course/the-complete-javascript-course/learn/lecture/22648153#overview]
// REF: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence

// Math Operators
/*const presentYear = 2037;
const ageJonas = presentYear - 1977; // o/p: 60
const ageSara = presentYear - 2018; //  o/p: 19
console.log(ageJonas, ageSara);
console.log(ageJonas * 2, ageJonas / 2, 2 ** 3);

// 2**3 means 2 to the poer of 3 2^3: 2*2*2
console.log('2**3/2^3:', 2 ** 3);

// String Concatenation: Adding 2 strings
const firstName = 'Jonas';
const lastName = 'Steward';
console.log(firstName + ' ' + lastName);

// Assignment Operators
let x = 10 + 5; //15
x += 10; //x = x + 10 (i.e 15+10=25)
x *= 4; //x = x*4 (i.e 25*4=100)
x++; // x = x+1 (i.e 100+1 = 101)
x--; // x = x-1 (i.e 101-1 = 100)
x--; // x = x-1 (i.e 100-1 = 100)
console.log('Total: ', x);
// x consists current value

// Comparison Operators [>, <, >=, <=]
console.log(ageJonas > ageSara);    // greater than...60 > 19 = true
console.log(ageJonas < ageSara);    // less than...60 < 19 = false

const fullAge = ageSara >= 18;
console.log(fullAge);    // greater than equal to ...60 >= 19 = true
console.log(presentYear - 1991, presentYear - 2018);    //46
*/

const presentYear = 2037;
const ageJonas = presentYear - 1991; // o/p: 46
const ageSara = presentYear - 2018; //  o/p: 19

console.log(presentYear - 1991 > presentYear - 2018);   // 46 > 19=true

// expontiation operator left-to-right execution
console.log(25 - 10 - 5); // 10

// expontiation operator left-to-right execution
let x, y;
x = y = 25 - 10 - 5;
console.log(x, y); // x = y = 10, x = 10

// Grouping precedence
// calculate the averagev age of 2 people
let avgAge = (ageJonas + ageSara) / 2;
console.log(ageJonas, ageSara, avgAge);    // o/p: 46+19 = 75/2 = 55.5;
