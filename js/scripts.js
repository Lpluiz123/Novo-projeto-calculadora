
const numbers = document.querySelectorAll(".number");

const operators = document.querySelectorAll(".operator");

const equal = document.querySelector(".equal");

const display = document.querySelector("#display-calculator");

const clearBtn = document.querySelector(".clear");

let firstValue = "";
let operator = "";
let secondValue = "";

numbers.forEach((number) => {
  number.addEventListener("click", () => {
    if (operator === "") {
      firstValue += number.value;
      display.value = firstValue;
    } else {
      secondValue += number.value;
      display.value = `${firstValue} ${operator} ${secondValue}`;
    }
  });
});

operators.forEach((operatorBtn) => {
  operatorBtn.addEventListener("click", () => {
    if (firstValue === "") {
      return;
    }

    operator = operatorBtn.value;
    display.value = `${firstValue} ${operator} ${secondValue}`;
  });
});


clearBtn.addEventListener("click", () => {
  display.value = "";
  firstValue = "";
  operator = "";
  secondValue = "";
});

equal.addEventListener("click", () => {
  if (firstValue !== "" && operator !== "" && secondValue !== "") {
    const result = operate(
      operator,
      parseFloat(firstValue),
      parseFloat(secondValue)
    );

    display.value = result;
    firstValue = result.toString();
    operator = "";
    secondValue = "";
  }
});

const operate = (op, num1, num2) => {
  switch (op) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 === 0) return "Error"; // Impede a divisão por zero
      return num1 / num2;
    default:
      return "Error";
  }
};

