// оголосили ціну як константу
const price = 100;

// правильно вибирали елементи (додали крапки для класів та лапки)
const button = document.querySelector('.calc-btn');
const input = document.querySelector('#qty');
const resultField = document.querySelector('.result');

// використали функцію як другий аргумент
button.addEventListener('click', () => {
  // отримали ЗНАЧЕННЯ і перетворили його на число
  const quantity = Number(input.value);

  // перевірили на від'ємне число
  if (quantity < 0) {
    resultField.innerText = 'Кількість не може бути менше 0!';
  } else if (input.value === "") {
    // якщо поле порожнє
    resultField.innerText = 'Будь ласка, введіть кількість.';
  } else {
    // ціна помножена на кількість
    const total = price * quantity;
    // правильний регістр властивості innerHTML
    resultField.innerHTML = `До сплати: <strong>${total}</strong> грн`;
  }
});