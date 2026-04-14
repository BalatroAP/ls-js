/*
Using arithmetic operators, get the individual digits of a 4-digit number like 4936:

    thousands place is 4
    hundreds place is 9
    tens place is 3
    ones place is 6
 */

const FOUR_DIGIT_NUMBER = 4936;

let tousandsPlace = ((FOUR_DIGIT_NUMBER - 936) / 1000) % 10;
let hundredsPlace = ((FOUR_DIGIT_NUMBER - 36) / 100) % 10;
let tensPlace = ((FOUR_DIGIT_NUMBER - 6) / 10) % 10;
let onesPlace = FOUR_DIGIT_NUMBER % 10;

console.log(
  `Thousands Place: ${tousandsPlace}\nHundreds Place: ${hundredsPlace}\nTens Place: ${tensPlace}\nOnes Place: ${onesPlace}`,
);
