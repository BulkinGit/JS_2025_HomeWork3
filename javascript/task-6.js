/*
6.	З клавіатури вводиться номер дня тижня. Вивести на екран назву дня.
*/

let weekNumber = parseInt(prompt("Введіть номер днятижня:", "1"));

let weekDay;

switch (weekNumber) {
  case 1:
    weekDay = "Monday";
    break;
  case 2:
    weekDay = "Tuesday";
    break;
  case 3:
    weekDay = "Wednesday";
    break;
  case 4:
    weekDay = "Thursday";
    break;
  case 5:
    weekDay = "Friday, end of work, time to drink alcohol";
    break;
  case 6:
    weekDay = "Saturday, bad day, bad after Friday";
    break;
  case 7:
    weekDay = "Sunday";
    break;
  default:
    weekDay = "no this number in week";
    break;
}

document.write(` "сьогодні у нас:" ${weekDay}`);
