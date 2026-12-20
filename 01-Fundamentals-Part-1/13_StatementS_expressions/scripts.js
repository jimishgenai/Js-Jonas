// StatementS & Expressions in Js
console.log(`StatementS & Expressions in Js...`);

// StatementsL if...else...
if (23 > 10) {
   const string = `23 is bigger`;
}
// above code 'Doesn't' produces a value

console.log(`I'm ${2026 - 1977} Years old.`);

//we codn't put any if statement inside 'literals', its doesn't work [Its gives unexpected token]
/* console.log(`I'm ${2026 - 1977} Years old ${if (23 > 10) {
    const string = `23 is bigger`;
 }}`);*/
// we can create as a correct way like below...
const me = 'Jonas';
console.log(`I am ${2026 - 1977} years old & I am ${me}`);

