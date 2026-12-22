// =====================================
// Завдання 1: Ромб із цифр розміру n
// =====================================
function task1() {
  const n = parseInt(prompt("Завдання 1. Введіть розмір ромба n (наприклад, 3):"));
  if (isNaN(n) || n < 1) {
    alert("Будь ласка, введіть натуральне число!");
    return;
  }

  let result = "";

  // Верхня частина ромба (разом із серединою)
  for (let i = 1; i <= n; i++) {
    let line = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) {
      line += j;
    }
    for (let j = i - 1; j >= 1; j--) {
      line += j;
    }
    result += line + "\n";
  }

  // Нижня частина ромба
  for (let i = n - 1; i >= 1; i--) {
    let line = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) {
      line += j;
    }
    for (let j = i - 1; j >= 1; j--) {
      line += j;
    }
    result += line + "\n";
  }

  console.log("=== Завдання 1: Ромб із цифр (n = " + n + ") ===\n" + result);
  document.getElementById("output").textContent = result;
  alert("Ромб побудовано! Результат виведено на сторінку та в консоль (F12).");
}

// =====================================
// Завдання 2: Числовий ряд S = 1 + 1/2 + ... + 1/n
// =====================================
function task2() {
  const n = parseInt(prompt("Завдання 2. Введіть кількість членів ряду n:"));
  if (isNaN(n) || n < 1) {
    alert("Будь ласка, введіть натуральне число!");
    return;
  }

  let sum = 0;
  let series = [];

  for (let i = 1; i <= n; i++) {
    sum += 1 / i;
    series.push(i === 1 ? "1" : `1/${i}`);
  }

  const text = `Ряд: ${series.join(" + ")}\nСума S = ${sum.toFixed(4)}`;
  console.log("=== Завдання 2 ===\n" + text);
  document.getElementById("output").textContent = text;
  alert(text);
}

// =====================================
// Завдання 3: Гра "Вгадай число" (від 1 до 20)
// =====================================
function task3() {
  const secretNumber = Math.floor(Math.random() * 20) + 1;
  let guess = null;
  let attempts = 0;

  while (guess !== secretNumber) {
    const input = prompt("Завдання 3. Вгадайте число від 1 до 20 (або натисніть Скасувати для виходу):");
    if (input === null) {
      console.log("Гру скасовано користувачем.");
      document.getElementById("output").textContent = "Гру скасовано.";
      return;
    }

    guess = parseInt(input);
    attempts++;

    if (isNaN(guess) || guess < 1 || guess > 20) {
      alert("Введіть ціле число від 1 до 20!");
    } else if (guess < secretNumber) {
      alert("Загадане число БІЛЬШЕ!");
    } else if (guess > secretNumber) {
      alert("Загадане число МЕНШЕ!");
    } else {
      const msg = `Вітаємо! Ви вгадали число ${secretNumber} з ${attempts}-ї спроби!`;
      console.log("=== Завдання 3 ===\n" + msg);
      document.getElementById("output").textContent = msg;
      alert(msg);
    }
  }
}
