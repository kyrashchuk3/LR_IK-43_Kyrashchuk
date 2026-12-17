// =====================================================================
// ЛР №6. Варіант 4
// Кнопка "Зменшити" робить квадрат менше на 15 пікселів,
// "Збільшити" — більше на 15 пікселів (кожен повторний натиск — ще на 15px).
// =====================================================================
const square = document.querySelector('.square');
const STEP = 15;
const MIN_SIZE = 5;    // щоб квадрат не зник зовсім
const MAX_SIZE = 500;  // щоб не вийшов за межі сторінки

let size = 50; // початковий розмір квадрата (як у style.css)

function setSize(newSize) {
  size = Math.min(MAX_SIZE, Math.max(MIN_SIZE, newSize));
  square.style.width = `${size}px`;
  square.style.height = `${size}px`;
  console.log(`Розмір квадрата: ${size}px × ${size}px`);
}

// одна функція-обробник на обидві кнопки: дія береться з data-action
document.querySelector('.row').addEventListener('click', event => {
  const action = event.target.dataset.action;
  if (action === 'decrease') setSize(size - STEP);
  if (action === 'increase') setSize(size + STEP);
});
