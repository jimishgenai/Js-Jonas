// JavaScript if...else statements

// If...else
/*
Programme-1
 Write a Program for...
 - checks weather a person is allowed to start taking a driver's licence or not
 - If yes... then will print that to the console
 - If no... then it will print to the console that 'how many years are left, until te person can start taking the driver's licence'
 */

const age = 15;
// const isOldEnough = age >= 18;

// if (isOldEnough) {
if (age >= 18) {
    console.log('Sarah can start the driving license!🚗');
}
else {
    const yearsLeft = 18 - age;
    console.log(`Sara is too young & she needs to wait till ${yearsLeft} more years for the driving license!🚗`);
}

/*
Programme-2
 Write a Program for...
 - create variable conditionally without always using console.log
 - Create a variable called 'century', which contain the century in which person was born
 - write a program:
    If the person was in 2015, than its 21st century
    for above program we need to write if...else statement
 */
const birthYear = 2012;
// const birthYear = 1998;
let century;

if (birthYear <= 2000) {    // if 2012 <= 2000 = false; if 1998 <= 2000 = true
    century = 20;
}
else {
    century = 21;           // else 1998 <= 2000 = true; ielse 2012 <= 2000 = false
}
console.log(century);