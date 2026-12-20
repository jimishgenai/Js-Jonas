// JavaScript Switch Statement
/*
   Example:
   - Lets have 1 variable 'weekDay'
   - Each day there is different activity
   - we gonna map one-activity to each day
*/
const day = 'Friday';

console.log(`Switch Statement...`);

switch (day) {
   case 'Monday': // day === 'Monday'
      console.log(`Plan my course Structure...`);
      console.log(`Go to Coding meetup`);
      break;
   case 'Tuesday': // day === Tuesday'
      console.log(`Prepare theory videos`);
      break;
   case 'Wednesday': //day === 'Wednesday'
   case 'Thursday': //day === 'Thursday'
      console.log(`Write code Examples`);
      break;
   case 'Friday': // day === 'Friday'
      console.log(`Record Videos`);
      break;
   case 'Saturday':  // day === 'Saturday'
   case 'Sunday':  // day === 'Sunday'
      console.log(`Enjoy Weekend...`);
      break;
   default: //Its act same a like else...block
      console.log(`Not a valid day!`);
      break;
}

// Try same logic using if...else statement. Use logical operator to translate the case of Wed & Thurs case
console.log(`If...else Statement...`);
if (day === 'Monday') {
   console.log(`Plan my course Structure...`);
   console.log(`Go to Coding meetup`);
}
else if (day === 'Tuesday') {
   console.log(`Prepare theory videos`);
}
else if (day === 'Wednesday' || day === 'Thursday') {
   console.log('Write code Examples');
}
else if (day === 'Friday') {
   console.log(`Write code Examples`);
}
else if (day === 'Saturday' || day === 'Sunday') {
   console.log(`Enjoy Weekend...`);
}
else {
   console.log(`Not a valid day!`);
}