// Дублює console.log та alert у вікно «Console» внизу сторінки
// (щоб результат було видно без відкриття DevTools).
(function () {
  const log = document.getElementById('log');
  if (!log) return;
  const fmt = a => (typeof a === 'string' ? a : JSON.stringify(a));
  const write = (cls, text) => {
    const line = document.createElement('div');
    line.className = cls;
    line.textContent = text;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
  };
  const origLog = console.log;
  const origAlert = window.alert;
  console.log = function (...args) {
    origLog.apply(console, args);
    write('out', args.map(fmt).join(' '));
  };
  window.alert = function (msg) {
    write('alert', '⚠ alert: ' + msg);
    origAlert(msg);
  };
  document.getElementById('clear-log').addEventListener('click', () => {
    log.innerHTML = '';
  });
})();
