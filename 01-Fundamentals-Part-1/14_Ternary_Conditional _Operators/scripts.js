// JavaScript Ternary ConditionalOperators in Js
const age = 23;
age >= 18 ? console.log(`I like to Drink wine 🍾`) :
   console.log(`I like to Drink Water 💧`);

const drink = age >= 18 ? 'wine 🍷' : 'water 💧';
console.log(`${drink}`);

let drink2;
if (age >= 18) {
   drink2 = 'wine';
}
else {
   drink2 = 'water';
}
console.log(`${drink2}`);
