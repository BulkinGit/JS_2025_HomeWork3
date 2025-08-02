/*
1.	З клавіатури вводяться імена двох дітей та кількість у них цукерок. Вивести не екран ім’я тієї дитини, у якої кількість цукерок є більшою, або вивести, що кількість однакова.
*/
let firstName = prompt("введіть перше імя", " ");
let numberOne = parseInt(prompt("введіть кількість цукерок", "2"));
let secondName = prompt("введіть друге імя", " ");
let numberTwo = parseInt(prompt("введіть кількість цукерок", "1"));

let winner;
let sum;

if (numberOne > numberTwo) {
  sum = numberOne - numberTwo;
  winner = `кількість цукерок у ${firstName} більше на (${sum})`;
} else if (numberTwo > numberOne) {
  sum = numberTwo - numberOne;
  winner = `кількість цукерок у ${secondName} більше на (${sum})`;
} else {
  winner = `кількість цукерок у ${firstName} та ${secondName} однакова`;
}

document.write(`"result ": ${winner} <br>`);
