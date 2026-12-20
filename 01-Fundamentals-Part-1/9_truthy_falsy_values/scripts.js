// JavaScript truthy- falsy values

console.log('Falsy values...');
console.log(`Boolean(0): ${Boolean(0)}`);
console.log(`undefined: ${Boolean(undefined)}`);
console.log(`Empty String{}: ${Boolean('Jonas')}`);
console.log(`Empty String{}: ${Boolean('')}`);
console.log(`Empty Object{}: ${Boolean({})}`);

// Example: Type coersion works in if..else condition
console.log(`'Number' falsy value [programm]`);
const money = 100;
if (money) {
    console.log(`Dont spend it all ;)`);
}
else {
    console.log(`You should get a job!`);

}

console.log(`'undefined' falsy value [programm]`);
let height = 123;
if (height) {
    console.log(`Height is defined!...`);
}
else {
    console.log(`Height is unDefined!...`);
}