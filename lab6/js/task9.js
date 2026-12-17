// =====================================================================
// ЛР №6. Варіант 9 (усі номери)
// По кліку на button.change-color змінити колір фону <body> через
// інлайн-стиль і записати значення кольору в span.color.
// =====================================================================
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeBtn = document.querySelector('.change-color');
const colorText = document.querySelector('.color');

changeBtn.addEventListener('click', () => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color; // інлайн-стиль
  colorText.textContent = color;
  console.log(`Background color: ${color}`);
});
