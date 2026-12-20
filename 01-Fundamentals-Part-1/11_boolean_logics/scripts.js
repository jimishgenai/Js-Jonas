// JavaScript Boolean logics
// AND, OR, NOT Operators**
/**
 * Example:
    age = 16;
    
    Boolan Variables:
        👉 A: Age is >(greater than) or = 20; [age(16) >= 20 ....false]
        👉 B: Age is <(less than) 30; [age(16) < 20 ....true]
 */
/**
 * Lets Use operators!:
 (A AND(&&) B)
    👉 A(false)
    👉 B(true)

    return false

 (A OR(||) B)
    👉 A(false)
    👉 B(true)

    return true

 (!A(false) AND B)
    👉 !A(true)
    👉 B(true)

    return true

 (A(false) AND !B(true))
    👉 A(false)
    👉 !B(false)

    return false
 */
const hasDriversLicense = true; //A
const hasGoodVision = true; //B
// const hasGoodVision = false; //B

console.log(hasDriversLicense && hasGoodVision); // true
// console.log(hasDriversLicense && hasGoodVision); // true && false = false
console.log(hasDriversLicense || hasGoodVision); // true || false = true
console.log(!hasDriversLicense); // !true = false

const shouldDive = hasDriversLicense && hasGoodVision;

// if (hasDriversLicense && hasGoodVision) {
//     console.log(`Sara able to drive!`);
// }
// else {
//     console.log(`Someone else should drive...`);
// }

// const isTired = false; // C
const isTired = false; // C
// true || true || false = true
// true || true || true = true
console.log(hasDriversLicense || hasGoodVision || isTired);

// true && true && false = false
// true && true && true = true
console.log(hasDriversLicense && hasGoodVision && isTired);

//true && true && !true = true && true && false = false
if (hasDriversLicense && hasGoodVision && !isTired) {
    console.log(`Sara able to drive!`);
}
else {
    console.log(`Someone else should drive...`);
}