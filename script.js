let calculatorScreen = document.getElementById("calculatorScreen");

const number9 = document.getElementsByClassName("btn-number-9");
const number8 = document.getElementsByClassName("btn-number-8");
const number7 = document.getElementsByClassName("btn-number-7");
const number6 = document.getElementsByClassName("btn-number-6");
const number5 = document.getElementsByClassName("btn-number-5");
const number4 = document.getElementsByClassName("btn-number-4");
const number3 = document.getElementsByClassName("btn-number-3");
const number02 = document.getElementsByClassName("btn-number-2");
const number01 = document.getElementsByClassName("btn-number-1");
const number0 = document.getElementsByClassName("btn-number-0");
const buttonSuma = document.getElementsByClassName("calculatorSum");
const buttonResta = document.getElementsByClassName("calculatorRest");
const buttonMult = document.getElementsByClassName("calculatorMult");
const buttonDiv = document.getElementsByClassName("calculatorDivi");
const buttonTotal = document.getElementById("calculatorTotal");
const buttonErase = document.getElementById("calculatorC");

number9[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 9;
});

number8[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 8;
});

number7[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 7;
});

number6[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 6;
});

number5[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 5;
});

number4[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 4;
});

number3[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 3;
});

number02[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 2;
});

number01[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 1;
});

number0[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value += 0;
});

buttonSuma[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value + " + ";
});

buttonResta[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value + " - ";
});

buttonMult[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value + " * ";
});

buttonDiv[0].addEventListener("click", function () {
  calculatorScreen.value = calculatorScreen.value + " / ";
});

buttonErase.addEventListener("click", function () {
  calculatorScreen.value = "";
});

calculatorTotal.addEventListener("click", function () {
  let numbers = calculatorScreen.value.split(" ");
  console.log(numbers);

  for (let i = 0; i < numbers.length; i++) {
    if (!numbers[i]) {
      return alert("Please enter a valid number");
    }
  }

  let total = `${parseInt(numbers[0])} ${numbers[1]} ${parseInt(numbers[2])}`;
  let totality = eval(total);
  calculatorScreen.value = totality;

  console.log(totality);
});
