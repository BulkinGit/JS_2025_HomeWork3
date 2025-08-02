/*
5.	З клавіатури вводиться назва категорії водія (А-мотоцикл, В-легковий автомобіль, С-вантажний автомобіль). Вивести на екран назву транспортного засобу, яким він може керувати.
*/
let driverСategory = prompt(`введіть категорію водійських прав A B C`, "A");
let driverVehicle;

switch (driverСategory) {
  case "A":
    driverVehicle = "moto";
    break;
  case "B":
    driverVehicle = "auto";
    break;
  case "C":
    driverVehicle = "big auto";
    break;
  default:
    driverVehicle = "no category";
    break;
}

document.write(`"вам дозволено керувати": ${driverVehicle} <br>`);
