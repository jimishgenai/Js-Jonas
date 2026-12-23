'use strict';
// function_calling_functions
/* Added feature:
        The fruit processor machine can only make juice of small pieces of the fruits
*/

// Lets make the machine called ...cutFruitPieces()
function cutFruitPieces(fruit){
    return fruit * 3;
}

function fruitProcessor(apples, oranges, bananas){
    // Use newly create here
    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);
    const bananaPieces = cutFruitPieces(bananas);

    const juice = `Juice with ${applePieces} pieces of apples, ${orangePieces} pieces of the Oranges and ${bananaPieces} pieces of Bananas`;

    return juice;
}

// whever we called fruitProcessor(2,3), its also calculate function cutFruitPieces()
// fruitProcessor(2,3); // 2,3 is apple & Orange parameter

/*
    apples(2)   // 2*4=8
    oranges(3)  // 2*4=12
    bananas(4)  // 4*4=16
*/
console.log(fruitProcessor(2,3,4));  // O/P: Juice with 8 pieces of apples, 12 pieces of the Oranges and 16 pieces of Bananas