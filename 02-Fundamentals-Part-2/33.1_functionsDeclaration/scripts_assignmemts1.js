// Javascript functions Practice...
console.log(`Javascript functions expression Practice...`);
// JS Functions expression Program for Shopping Cart
// 1. calculateSubtotal()
// 2. calculateTax()
// 3. calculateDiscount()
// 4. calculateFinalAmount()

// 1. calculateSubtotal()
const calculateSubtotal = function(price, quantity){
  return price * quantity;
}
const isSubtotal = calculateSubtotal(1000, 3);
console.log(`Subtotal is: ${isSubtotal}`);

// 2. calculateTax()
const calculateTax = function(amount, taxPercentage){
  return amount * taxPercentage / 100;
}
const isTax = calculateTax(isSubtotal, 18);
console.log(`Tax is: ${isTax}`);

// 3. calculateDiscount()
const calculateDiscount = function(amount, discountPercentage){
  return amount * discountPercentage / 100;
}
const isDiscount = calculateDiscount(isSubtotal, 10);
console.log(`Discount is: ${isDiscount}`);

// 4. calculateFinalAmount()
const isFinalAmount = isSubtotal + isTax - isDiscount;
console.log(`Final Amount is: ${isFinalAmount}`);