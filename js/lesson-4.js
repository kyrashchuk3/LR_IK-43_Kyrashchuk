// =====================================================================
//  ЛАБОРАТОРНА РОБОТА №4
//  Основи JavaScript у HTML-документі. Шаблонні рядки. Керування
//  порядком обчислень. Масиви. Методи масивів. Функції.
//  Виконавець: Киращук Микола Петрович, ІК-43
//  Номер у списку групи: 4 (парний) → завдання для парних номерів,
//  варіант завдань №7 і №9 — 4.
// =====================================================================


// ---------------------------------------------------------------------
// ЗАВДАННЯ 1 (парні номери)
// Збережіть введене значення часу (год:хвил) (використати метод prompt())
// у змінну hour.
// Вивести це значення у Console, використовуючи шаблонний рядок.
// Перевірити до якої чверті години відноситься введене значення.
// Відповідь вивести за допомогою alert().
// Наприклад: при введенні 10:30 виведе «Перша чверть години»
// Підказка: не забудьте зробити ряд перевірок.
// ---------------------------------------------------------------------
function task1() {
  const hour = prompt('Введіть час у форматі год:хвил (наприклад, 10:30)');
  console.log(`Введене значення: ${hour}`);

  // перевірка 1: користувач натиснув Cancel або нічого не ввів
  if (hour === null || hour.trim() === '') {
    alert('Ви нічого не ввели');
    return;
  }

  // перевірка 2: формат год:хвил
  const match = hour.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) {
    alert('Неправильний формат. Потрібно год:хвил, наприклад 10:30');
    return;
  }

  const h = Number(match[1]);
  const m = Number(match[2]);

  // перевірка 3: допустимі значення годин і хвилин
  if (h > 23 || m > 59) {
    alert('Години мають бути 0–23, хвилини 0–59');
    return;
  }

  // Година ділиться на 4 чверті по 15 хв:
  // 0–14 — перша, 15–29 — друга, 30–44 — третя, 45–59 — четверта.
  // (Приклад у методичці «10:30 → перша чверть» не збігається з таким поділом,
  //  тому використано математично коректний варіант: 10:30 → третя чверть.)
  let quarter;
  if (m < 15) quarter = 'Перша';
  else if (m < 30) quarter = 'Друга';
  else if (m < 45) quarter = 'Третя';
  else quarter = 'Четверта';

  console.log(`${h}:${String(m).padStart(2, '0')} → ${quarter} чверть години`);
  alert(`${quarter} чверть години`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 2 (парні номери)
// Змінна day може набувати одне із 7 значень: '1', '2'... '6' '7'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну finish запише понеділок,
// якщо має значення '2' – вівторок і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач введе
// в prompt щось інше.
// Значення змінної finish виведіть в консоль.
// ---------------------------------------------------------------------
function task2() {
  const day = prompt('Введіть номер дня тижня (1–7)');
  let finish;

  switch (day) {
    case '1': finish = 'понеділок'; break;
    case '2': finish = 'вівторок'; break;
    case '3': finish = 'середа'; break;
    case '4': finish = 'четвер'; break;
    case '5': finish = "п'ятниця"; break;
    case '6': finish = 'субота'; break;
    case '7': finish = 'неділя'; break;
    default: finish = 'такого дня тижня не існує';
  }

  console.log(`day = ${day} → finish = ${finish}`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 3 (парні номери)
// Є декілька користувачів User1, User2, User3, з відповідними паролями.
// (Об'явити, проініціалізувати)
// Написати програмний код, який запитуватиме у користувача логін
// (використати prompt) і виводить результат в консоль браузера,
// використовуючи шаблонний рядок.
// Після цього ввести логін користувача. Додайте перевірку введеного
// користувачем значення:
//  - якщо відвідувач вводить, наприклад, "User1" або "User2" або "User3",
//    то prompt запитує пароль. У випадку вдалої ідентифікації в alert
//    вивести «Hello, User1» або «Hello, User2» або «Hello, User3»;
//  - якщо нічого не ввели або натиснули Cancel, то prompt знову просить
//    ввести логін користувача;
//  - в іншому випадку вивести в alert рядок "I don't know you"
// ---------------------------------------------------------------------
function task3() {
  const users = {
    User1: 'pass111',
    User2: 'pass222',
    User3: 'pass333',
  };

  let login = prompt('Введіть логін');
  console.log(`Введений логін: ${login}`);

  // поки нічого не ввели або натиснули Cancel — питаємо знову (максимум 3 спроби,
  // щоб не заблокувати сторінку нескінченним циклом)
  let attempts = 1;
  while ((login === null || login.trim() === '') && attempts < 3) {
    login = prompt('Логін не введено. Введіть логін ще раз');
    console.log(`Повторно введений логін: ${login}`);
    attempts++;
  }
  if (login === null || login.trim() === '') {
    console.log('Логін так і не введено — вихід');
    return;
  }

  login = login.trim();

  if (login in users) {
    const password = prompt(`Введіть пароль для ${login}`);
    if (password === users[login]) {
      alert(`Hello, ${login}`);
      console.log(`Успішний вхід: ${login}`);
    } else {
      alert('Wrong password');
      console.log(`Невірний пароль для ${login}`);
    }
  } else {
    alert("I don't know you");
    console.log(`Невідомий користувач: ${login}`);
  }
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 4 (парні номери)
// Оголоси функцію getShippingMessage, яка очікує три параметри, значення
// яких будуть задаватися під час її виклику:
//  • country — перший параметр, рядок, що містить країну доставки
//  • price — другий параметр, число, що містить загальну вартість товару
//  • deliveryFee — третій параметр, число, що містить вартість доставки
// Напиши код функції так, щоб вона повертала рядок з повідомленням про
// доставку товару в країну користувача:
// "Shipping to <country> will cost <totalPrice> credits", де:
//  • <country> — це країна доставки
//  • <totalPrice> — це загальна вартість замовлення, що включає вартість
//    товару і його доставки
// ---------------------------------------------------------------------
function getShippingMessage(country, price, deliveryFee) {
  const totalPrice = price + deliveryFee;
  return `Shipping to ${country} will cost ${totalPrice} credits`;
}

function task4() {
  console.log(getShippingMessage('Australia', 120, 50)); // Shipping to Australia will cost 170 credits
  console.log(getShippingMessage('Germany', 80, 20));    // Shipping to Germany will cost 100 credits
  console.log(getShippingMessage('Sweden', 100, 20));    // Shipping to Sweden will cost 120 credits
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 5 (парні номери)
// Станція з продажу ремонтних дроїдів.
// Оголоси функцію makeTransaction(quantity, pricePerDroid, customerCredits),
// яка складає та повертає повідомлення про купівлю ремонтних дроїдів.
//  • quantity — кількість замовлених дроїдів
//  • pricePerDroid — ціна одного дроїда
//  • customerCredits — сума коштів на рахунку клієнта
// Доповни функцію таким чином:
//  - Оголоси змінну для зберігання загальної суми замовлення і задай їй
//    вираз розрахунку цієї суми.
//  - Додай перевірку, чи зможе клієнт оплатити замовлення:
//    якщо сума до сплати перевищує кількість кредитів на рахунку клієнта,
//    функція має повертати рядок "Insufficient funds!"
//    в іншому випадку — рядок "You ordered <quantity> droids worth
//    <totalPrice> credits!"
// ---------------------------------------------------------------------
function makeTransaction(quantity, pricePerDroid, customerCredits) {
  const totalPrice = quantity * pricePerDroid;

  if (totalPrice > customerCredits) {
    return 'Insufficient funds!';
  }
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task5() {
  console.log(makeTransaction(5, 3000, 23000));  // You ordered 5 droids worth 15000 credits!
  console.log(makeTransaction(3, 1000, 15000));  // You ordered 3 droids worth 3000 credits!
  console.log(makeTransaction(10, 5000, 8000));  // Insufficient funds!
  console.log(makeTransaction(8, 2000, 10000));  // Insufficient funds!
  console.log(makeTransaction(10, 500, 5000));   // You ordered 10 droids worth 5000 credits!
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 6 (парні номери)
// Напиши функцію під назвою makeArray, яка приймає три параметри:
// firstArray (масив), secondArray (масив) і maxLength (число).
// Функція повинна створювати новий масив, який містить усі елементи з
// firstArray, а потім усі елементи з secondArray.
//  - Якщо кількість елементів у новому масиві перевищує maxLength,
//    функція повинна повернути копію масиву з довжиною maxLength елементів.
//  - В іншому випадку функція повинна повернути весь новий масив.
// ---------------------------------------------------------------------
function makeArray(firstArray, secondArray, maxLength) {
  const newArray = firstArray.concat(secondArray);

  if (newArray.length > maxLength) {
    return newArray.slice(0, maxLength);
  }
  return newArray;
}

function task6() {
  console.log(makeArray(['Mango', 'Poly'], ['Ajax', 'Chelsea'], 3));        // ['Mango', 'Poly', 'Ajax']
  console.log(makeArray(['Mango', 'Poly', 'Houston'], ['Ajax', 'Chelsea'], 4)); // ['Mango', 'Poly', 'Houston', 'Ajax']
  console.log(makeArray(['Mango'], ['Ajax', 'Chelsea', 'Poly', 'Houston'], 3)); // ['Mango', 'Ajax', 'Chelsea']
  console.log(makeArray(['Earth', 'Jupiter'], ['Neptune', 'Uranus'], 2));   // ['Earth', 'Jupiter']
  console.log(makeArray(['Earth', 'Jupiter'], ['Neptune', 'Uranus'], 10));  // ['Earth', 'Jupiter', 'Neptune', 'Uranus']
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 7 (варіант 4)
// 1. Задані одновимірні масиви А, В з 10 чисел. Побудувати масив С,
//    кожний елемент якого обчислюється за формулою:
//         c[i] = 1 / (a[i] - b[i]),  якщо a[i] ≠ b[i]
//         c[i] = 1,                  якщо a[i] = b[i]
//    В масиві С поміняти максимальний елемент і перший. Вивести масиви
//    до переставлення елементів та після. Застосувати функції.
// 2. Упорядкувати масив у порядку зростання методом бульбашки.
//    Надрукувати вхідний та вихідний масив. Застосувати функції.
// ---------------------------------------------------------------------

// випадкове ціле число в діапазоні [min, max]
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// масив з n випадкових цілих чисел
function createRandomArray(n, min = -10, max = 10) {
  const arr = [];
  for (let i = 0; i < n; i++) arr.push(randomInt(min, max));
  return arr;
}

// побудова масиву C за формулою
function buildC(a, b) {
  const c = [];
  for (let i = 0; i < a.length; i++) {
    c.push(a[i] !== b[i] ? 1 / (a[i] - b[i]) : 1);
  }
  return c;
}

// індекс максимального елемента
function indexOfMax(arr) {
  let idx = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[idx]) idx = i;
  }
  return idx;
}

// поміняти місцями максимальний і перший елементи (повертає новий масив)
function swapMaxWithFirst(arr) {
  const res = [...arr];
  const iMax = indexOfMax(res);
  [res[0], res[iMax]] = [res[iMax], res[0]];
  return res;
}

// сортування бульбашкою за зростанням (повертає новий масив)
function bubbleSort(arr) {
  const res = [...arr];
  for (let i = 0; i < res.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < res.length - 1 - i; j++) {
      if (res[j] > res[j + 1]) {
        [res[j], res[j + 1]] = [res[j + 1], res[j]];
        swapped = true;
      }
    }
    if (!swapped) break;   // масив уже відсортований
  }
  return res;
}

const round3 = arr => arr.map(x => Math.round(x * 1000) / 1000);

function task7() {
  const A = createRandomArray(10);
  const B = createRandomArray(10);
  B[3] = A[3];                      // гарантуємо хоча б один випадок a[i] = b[i]
  const C = buildC(A, B);

  console.log(`A = [${A.join(', ')}]`);
  console.log(`B = [${B.join(', ')}]`);
  console.log(`C до переставлення:    [${round3(C).join(', ')}]`);

  const C2 = swapMaxWithFirst(C);
  console.log(`Максимальний елемент C: ${round3([C[indexOfMax(C)]])[0]} (індекс ${indexOfMax(C)})`);
  console.log(`C після переставлення: [${round3(C2).join(', ')}]`);

  const sorted = bubbleSort(C2);
  console.log(`Вхідний масив:   [${round3(C2).join(', ')}]`);
  console.log(`Вихідний масив (бульбашка, за зростанням): [${round3(sorted).join(', ')}]`);
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 8 (парні номери)
// Є двовимірний масив додатніх і від'ємних чисел (об'явити,
// проініціалізувати генератором випадкових чисел). Вивести у Console.
// Збережи перший і останній елементи масиву в окремі змінні.
// Вставити 25 після другого елемента масиву. Вивести у Console браузера.
// ---------------------------------------------------------------------
function createRandomMatrix(rows, cols, min = -50, max = 50) {
  const m = [];
  for (let i = 0; i < rows; i++) {
    m.push(createRandomArray(cols, min, max));
  }
  return m;
}

function task8() {
  const matrix = createRandomMatrix(4, 5);
  console.log('Двовимірний масив:');
  console.table(matrix);
  console.log(JSON.stringify(matrix));

  // перший і останній елементи двовимірного масиву
  const first = matrix[0][0];
  const lastRow = matrix[matrix.length - 1];
  const last = lastRow[lastRow.length - 1];
  console.log(`Перший елемент: ${first}, останній елемент: ${last}`);

  // вставити 25 після другого елемента: у кожному рядку — через splice
  matrix.forEach(row => row.splice(2, 0, 25));
  console.log('Після вставки 25 після другого елемента кожного рядка:');
  console.table(matrix);
  console.log(JSON.stringify(matrix));
}


// ---------------------------------------------------------------------
// ЗАВДАННЯ 9 (варіант 4) — Текстовий редактор
// Реалізувати редактор, який би дозволяв виконувати форматування тексту,
// який уводиться. Обов'язкові елементи форматування: напівжирність,
// нахил, підкреслювання, колір тексту, регістр символів.
// Елементи форматування мають бути доступними через відповідні кнопки,
// форматований текст – у окремому вікні на сторінці.
// ---------------------------------------------------------------------
function initEditor() {
  const input = document.getElementById('editor-input');
  const output = document.getElementById('editor-output');
  const color = document.getElementById('editor-color');
  if (!input || !output) return;

  // стан форматування
  const state = { bold: false, italic: false, underline: false, color: '#111827', textCase: 'none' };

  const caseFns = {
    none: t => t,
    upper: t => t.toUpperCase(),
    lower: t => t.toLowerCase(),
    title: t => t.toLowerCase().replace(/(^|\s)(\S)/g, (m, s, ch) => s + ch.toUpperCase()),
  };

  function render() {
    output.textContent = caseFns[state.textCase](input.value) || 'Тут з\'явиться форматований текст…';
    output.style.fontWeight = state.bold ? '700' : '400';
    output.style.fontStyle = state.italic ? 'italic' : 'normal';
    output.style.textDecoration = state.underline ? 'underline' : 'none';
    output.style.color = state.color;
    console.log(`Редактор: ${JSON.stringify(state)}`);
  }

  // кнопки-перемикачі B / I / U
  document.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle;
      state[key] = !state[key];
      btn.classList.toggle('on', state[key]);
      render();
    });
  });

  // кнопки регістру
  document.querySelectorAll('[data-case]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.textCase = btn.dataset.case;
      document.querySelectorAll('[data-case]').forEach(b => b.classList.toggle('on', b === btn));
      render();
    });
  });

  color.addEventListener('input', () => { state.color = color.value; render(); });
  input.addEventListener('input', render);
  render();
}


// ---------------------------------------------------------------------
// Підключення завдань до кнопок на сторінці
// ---------------------------------------------------------------------
const tasks = { task1, task2, task3, task4, task5, task6, task7, task8 };

document.querySelectorAll('[data-run]').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.run;
    const title = btn.closest('.task').querySelector('h3').textContent.trim();
    console.log(`%c▶ ${title}`, 'color:#2563eb;font-weight:bold');
    tasks[name]();
  });
});

initEditor();
