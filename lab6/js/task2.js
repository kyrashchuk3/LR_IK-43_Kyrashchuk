// =====================================================================
// ЛР №6. Варіант 2 (парні номери)
// Після натискання кнопки "SWAP ME" здійснюється обмін вмістом між двома
// інпутами. Можна натиснути на неї кілька разів або вручну змінити вміст.
// =====================================================================
const swapBtn = document.querySelector('#swap-btn');
const firstInput = document.querySelector('#first');
const secondInput = document.querySelector('#second');

swapBtn.addEventListener('click', () => {
  // деструктуризація масиву міняє значення місцями без тимчасової змінної
  [firstInput.value, secondInput.value] = [secondInput.value, firstInput.value];
  console.log(`SWAP: перший = "${firstInput.value}", другий = "${secondInput.value}"`);
});
