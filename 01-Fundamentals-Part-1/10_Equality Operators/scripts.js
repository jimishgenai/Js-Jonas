// JavaScript Equality Operators

console.log('Equality Operators (Program...)');
const age = 18;
if (age === 18)
    console.log(`You become an Adult...`);
else
    console.log(`You are underage..`);


console.log('Loose Equality Operators (Program...)');
// console.log(`18 == 18: ${'18' == 18}`);
// console.log(`18 === 18: ${'18' === 18}`);
if (age === 18)
    console.log(`You become an Adult...(strict)`);
if (age == 18)
    console.log(`You are underage...(loose)`);

console.log('Equality Operators (Program...)');

const favoriteNumber = Number(prompt("Whats your favorite number?"));
console.log(`Favorite NUmber: ${favoriteNumber}`);
console.log(`Favorite NUmber: ${typeof (favoriteNumber)}`);

if (favoriteNumber === 23) {  //'23' === 23 -> FALSE
    console.log(`${favoriteNumber} is an amazing number!`);
    console.log(`${typeof (favoriteNumber)}`);
}
else if (favoriteNumber === 7) {
    console.log(`${favoriteNumber} is also a cool number!!!`);
}
else if (favoriteNumber === 9) {
    console.log(`${favoriteNumber} is lucky number!!!`);
}
else {
    console.log(`Number is not 23, 7 or 9`);
}

if (favoriteNumber !== 23) {
    console.log(`Why not 23`);

}
