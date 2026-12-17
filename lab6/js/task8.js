// =====================================================================
// ЛР №6. Варіант 8 (усі номери) — форма логіна
// 1. Обробка відправлення form.login-form за подією submit.
// 2. Сторінка не перезавантажується.
// 3. Якщо є незаповнені поля — alert 'All form fields must be filled in'
//    (без атрибута required, валідація саме через JS).
// 4. Значення полів збираються в об'єкт { email, password } (ключ — name
//    інпута), очищені від пробілів по краях; доступ через form.elements.
// 5. Об'єкт виводиться в консоль, поля очищуються методом reset().
// =====================================================================
const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', event => {
  event.preventDefault(); // без перезавантаження сторінки

  const { email, password } = event.currentTarget.elements;
  const data = {
    [email.name]: email.value.trim(),
    [password.name]: password.value.trim(),
  };

  if (data.email === '' || data.password === '') {
    alert('All form fields must be filled in');
    return;
  }

  console.log(data);
  event.currentTarget.reset();
});
