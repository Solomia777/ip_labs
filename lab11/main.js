// =====================================
// Завдання 1: Іменована функція calculateSum(n)
// =====================================
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

function runTask1() {
  const n = parseInt(prompt("Завдання 1. Введіть натуральне число n:"));
  if (isNaN(n) || n < 1) return alert("Введіть коректне натуральне число!");
  const res = `Сума чисел від 1 до ${n} = ${calculateSum(n)}`;
  console.log(res);
  document.getElementById("output").textContent = res;
}

// =====================================
// Завдання 2: Функціональний вираз multiply(a, b)
// =====================================
const multiply = function(a, b) {
  return a * b;
};

function runTask2() {
  const a = parseFloat(prompt("Завдання 2. Введіть перше число a:"));
  const b = parseFloat(prompt("Завдання 2. Введіть друге число b:"));
  if (isNaN(a) || isNaN(b)) return alert("Введіть коректні числа!");
  const res = `multiply(${a}, ${b}) = ${multiply(a, b)}`;
  console.log(res);
  document.getElementById("output").textContent = res;
}

// =====================================
// Завдання 3: Стрілкова функція power(a, b)
// =====================================
const power = (a, b) => a ** b;

function runTask3() {
  const a = parseFloat(prompt("Завдання 3. Введіть основу a:"));
  const b = parseFloat(prompt("Завдання 3. Введіть степінь b:"));
  if (isNaN(a) || isNaN(b)) return alert("Введіть коректні числа!");
  const res = `power(${a}, ${b}) = ${power(a, b)}`;
  console.log(res);
  document.getElementById("output").textContent = res;
}

// =====================================
// Завдання 4: Рекурсивна функція harmonicSeries(n)
// S = 1 + 1/2 + 1/3 + ... + 1/n
// =====================================
function harmonicSeries(n) {
  if (n <= 1) {
    return 1;
  }
  return (1 / n) + harmonicSeries(n - 1);
}

function runTask4() {
  const n = parseInt(prompt("Завдання 4. Введіть кількість членів ряду n:"));
  if (isNaN(n) || n < 1) return alert("Введіть коректне натуральне число!");
  const res = `harmonicSeries(${n}) = ${harmonicSeries(n).toFixed(4)}`;
  console.log(res);
  document.getElementById("output").textContent = res;
}

// =====================================
// Завдання 5: Функція-замикання createMultiplier(multiplier)
// =====================================
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

function runTask5() {
  const m = parseFloat(prompt("Завдання 5. Введіть множник (multiplier):"));
  const num = parseFloat(prompt("Завдання 5. Введіть число для множення:"));
  if (isNaN(m) || isNaN(num)) return alert("Введіть коректні числа!");
  const multiplyBy = createMultiplier(m);
  const res = `Створено функцію-множник на ${m}.\nРезультат multiplyBy(${num}) = ${multiplyBy(num)}`;
  console.log(res);
  document.getElementById("output").textContent = res;
}

// =====================================
// Завдання 6*: processSet(set, callback)
// =====================================
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

function runTask6() {
  const mySet = new Set([1, 2, 3, 4, 5]);
  let lines = ["Початкова множина Set: {1, 2, 3, 4, 5}", "Застосування колбеку (квадрат числа):"];
  processSet(mySet, (el) => {
    const line = `${el} -> ${el * el}`;
    console.log(line);
    lines.push(line);
  });
  document.getElementById("output").textContent = lines.join("\n");
}
