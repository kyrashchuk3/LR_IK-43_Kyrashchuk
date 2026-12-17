// =====================================================================
// ЛР №6. Варіант 7 (усі номери)
// 1. Порахувати і вивести в консоль кількість категорій в ul#categories
//    (елементів li.item).
// 2. Для кожного li.item вивести текст заголовка (h2) і кількість елементів
//    у категорії (усіх вкладених li).
// Використати forEach() і властивості навігації по DOM.
// =====================================================================
const categories = document.querySelectorAll('#categories > li.item');
console.log(`Number of categories: ${categories.length}`);

categories.forEach(category => {
  const title = category.firstElementChild;           // <h2>
  const list = title.nextElementSibling;              // вкладений <ul>
  console.log(`Category: ${title.textContent}`);
  console.log(`Elements: ${list.children.length}`);   // кількість <li>
});
