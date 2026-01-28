let output = document.getElementById("out");
let numberInput = document.getElementById("input");
let btn = document.getElementById("btn");
let numbersArray = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];

let converter = {
  1: "I",
  4: "IV",
  5: "V",
  9: "IX",
  10: "X",
  40: "XL",
  50: "L",
  90: "XC",
  100: "C",
  400: "CD",
  500: "D",
  900: "CM",
  1000: "M",
};

function convertToRoman(num) {
  let result = "";
  let i = 0;
  while (num > 0) {
    let subtract = numbersArray[i];
    if (subtract > num) {
      i++;
    } else {
      num -= subtract;
      result += converter[subtract];
    }
  }
  return result;
}

btn.addEventListener("click", () => {
  let num = parseInt(numberInput.value);
  if (isNaN(num) || num <= 0) {
    output.textContent = "Введите корректное положительное число";
    return;
  }
  output.textContent = convertToRoman(num);
});
