'use strict';
const amount = document.getElementById('amount');
const amountValue = document.getElementById('amount-value');
const result = document.getElementById('result');
const rate = document.getElementById('rate');
const reserves = document.getElementById('reserves');
const fmt = (n, digits) => n.toLocaleString('ru-RU', {minimumFractionDigits: digits, maximumFractionDigits: digits});
function updateSimulation() {
  const x = Number(amount.value);
  const remaining = 10000 / (100 + x);
  const received = 100 - remaining;
  amountValue.value = x;
  result.value = fmt(received, 2);
  rate.value = fmt(received / x, 3);
  reserves.value = `${100 + x} A / ${fmt(remaining, 2)} B`;
}
amount.addEventListener('input', updateSimulation);
updateSimulation();
const feedback = document.getElementById('quiz-feedback');
document.querySelectorAll('.answers button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.answers button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  feedback.textContent = button.dataset.correct === 'true' ? 'Верно. Открытый код можно изучать, но ошибки и другие уязвимости всё равно возможны.' : 'Не совсем. Открытость помогает проверять код, но сама по себе не исключает ошибок.';
}));
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = `${total > 0 ? Math.min(100, Math.max(0, window.scrollY / total * 100)) : 0}%`;
}
window.addEventListener('scroll', updateProgress, {passive: true});
window.addEventListener('resize', updateProgress);
updateProgress();
