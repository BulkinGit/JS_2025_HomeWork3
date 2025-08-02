/*
4.	З клавіатури вводиться вік людини. Вивести на екран ким він є (дитиною у садочку, школярем, студентом, працівником, пенсіонером).
*/
let humanAge = parseInt(prompt("введіть вік", "15"));
let humanStatus;

if (Number.isNaN(humanAge) || humanAge <= 1) {
  humanStatus = `не коректні дані`;
} else if (humanAge >= 2 && humanAge <= 5) {
  humanStatus = `садочок`;
} else if (humanAge >= 6 && humanAge <= 17) {
  humanStatus = `школа`;
} else if (humanAge >= 18 && humanAge <= 22) {
  humanStatus = `університет`;
} else if (humanAge >= 23 && humanAge <= 65) {
  humanStatus = `робота`;
} else {
  humanStatus = `пенсія`;
}
document.write(`"total summ product": ${humanStatus} <br>`);
