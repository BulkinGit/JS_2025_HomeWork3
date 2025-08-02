/*
3.	Випадковим чином генерується число від 1 до 5. Спробуйте вгадати число за 2 спроби.
*/
let someNumber = parseInt(prompt("введіть будь яке число від 1 до 5", " "));
const min = 1;
const max = 5;
let randomNumber = Math.round(Math.random() * (max - min) + min);
let result;

if (someNumber < min || someNumber > max) {
  result = `"ви ввели число не за умовою, перечитайте умови"`;
} else if (Number.isNaN(someNumber)) {
  result = `"ви абсолютно нічого не ввели, перечитайте умови"`;
} else if (someNumber === randomNumber) {
  result = `"ви вгадали таємне число " ${randomNumber}`;
} else {
  result = `"ви не вгадали число" ${randomNumber}`;
}

document.write(`"result": ${result} <br>`);
