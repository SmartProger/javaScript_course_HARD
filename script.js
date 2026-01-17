/* первый способ */
/* остаток от деления */

let num = 266219;
let result = 1;

while (num > 0) {
  // пока число не кончилось
  let digit = num % 10; // последняя цифра
  num = Math.floor(num / 10); // отбрасывваем последнюю цифру
  result *= digit; // перемножаем цифры
}

console.log(result);

/* второй способ */
/* через массив */
let num1 = 266219;
let result1 = 1;
array = num1
  .toString() // переводим в строку
  .split("") // разбиваем
  .forEach((el) => {
    // перебираем массив
    result1 *= el; // перемножаем элементы
  });

console.log(result1);

console.log(result === result1);

pow3 = result ** 3; // возводим в 3 степень
console.log(pow3);

console.log(pow3.toString().substr(0, 2)); // первые 2 цифры
