/*
2.	З клавіатури вводиться ціна товару і кількість грошей. Якщо грошей не вистачає то відмовляємо у покупці, інакше, якщо ще залишаються гроші, то пропонуємо купити лотерею за 4 грн.
*/
let cash = parseFloat(prompt("value cash", "50"));
let product = parseFloat(prompt("value product", "3.8"));
const lottery = 4;
let total = cash - product;
let proposition;
if (cash >= product && total >= lottery) {
  proposition = `ваш залишок від покупки складає ${total}грн пропонуєму придбати лоторею за ${lottery}грн`;
} else if (cash >= product && total < lottery) {
  proposition = `ваш залишок від покупки складає ${total}грн вам не вистачає кешу придбати лоторею за ${lottery}грн`;
} else {
  proposition = `у вас не вистачає коштів, ідіть геть`;
}

document.write(`"ваші відвідини магазину": ${proposition} <br>`);
