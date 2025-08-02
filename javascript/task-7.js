/*
7.	З клавіатури вводиться номер місяця. Вивести до якої пори він відноситься
*/

let monthNumber = parseInt(prompt("Введіть номер місяця:", "1"));

let season;

switch (monthNumber) {
  case 12:
    season = "winter";
  case 1:
    season = "winter";
  case 2:
    season = "winter";
    break;
  case 3:
    season = "spring";
  case 4:
    season = "spring";
  case 5:
    season = "spring";
    break;
  case 6:
    season = "summer";
  case 7:
    season = "summer";
  case 8:
    season = "summer";
    break;
  case 9:
    season = "autumn";
  case 10:
    season = "autumn";
  case 11:
    season = "autumn";
    break;
  default:
    season = "Incorrect month number ";
    break;
}

document.write(` "сьогодні у нас:" ${season}`);
