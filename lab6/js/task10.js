// =====================================================================
// ЛР №6. Варіант 10 (усі номери)
// Create — провалідувати число в input (1–100) і відрендерити стільки <div>
// у div#boxes; інпут очищується; нова колекція замінює стару.
// Destroy — очистити колекцію.
// Перший div 30×30px, кожен наступний на 10px більший, колір випадковий.
// =====================================================================
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const input = document.querySelector('#controls input');
const createBtn = document.querySelector('[data-create]');
const destroyBtn = document.querySelector('[data-destroy]');
const boxes = document.querySelector('#boxes');

function createBoxes(amount) {
  destroyBoxes(); // нова колекція рендериться замість старої
  const elements = [];
  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement('div');
    const size = 30 + i * 10;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();
    elements.push(box);
  }
  boxes.append(...elements); // одна операція вставки в DOM
}

function destroyBoxes() {
  boxes.innerHTML = '';
}

createBtn.addEventListener('click', () => {
  const amount = Number(input.value);
  if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
    console.log(`"${input.value}" — некоректне значення, потрібне ціле число від 1 до 100`);
    return;
  }
  createBoxes(amount);
  console.log(`Створено ${amount} елементів`);
  input.value = '';
});

destroyBtn.addEventListener('click', () => {
  destroyBoxes();
  console.log('Колекцію очищено');
});
