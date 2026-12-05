// ==========================================
// Завдання 1: Hoisting (підняття змінних)
// ==========================================
console.log("=== Завдання 1 ===");

console.log(a); // undefined (var піднімається на початок області видимості та ініціалізується undefined)
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization (let перебуває у тимчасовій мертвій зоні - TDZ)
} catch (error) {
  console.log("Помилка для b:", error.name + " - " + error.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization (const також перебуває у TDZ до ініціалізації)
} catch (error) {
  console.log("Помилка для c:", error.name + " - " + error.message);
}
const c = 30;


// ==========================================
// Завдання 2: Область видимості (Scope)
// ==========================================
console.log("=== Завдання 2 ===");

function testScope() {
  if (true) {
    var x = 5;    // Функціональна область видимості (доступна в межах усієї функції testScope)
    let y = 10;   // Блокова область видимості (доступна лише всередині блоку if)
    const z = 15; // Блокова область видимості (доступна лише всередині блоку if)
  }

  console.log(x); // 5 (var ігнорує блокову область видимості if)

  try {
    console.log(y); // ReferenceError: y is not defined (let не доступна поза межами блоку if)
  } catch (error) {
    console.log("Помилка для y:", error.name + " - " + error.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined (const не доступна поза межами блоку if)
  } catch (error) {
    console.log("Помилка для z:", error.name + " - " + error.message);
  }
}
testScope();


// ==========================================
// Завдання 3: Приведення типів (Type Coercion)
// ==========================================
console.log("=== Завдання 3 ===");

console.log(5 + "5");        // "55" (оператор + з рядком виконує конкатенацію, перетворюючи число 5 у рядок)
console.log("5" - 2);        // 3 (оператор - працює лише з числами, тому рядок "5" приводиться до числа 5)
console.log(true + false);   // 1 (логічні значення приводяться до чисел: true -> 1, false -> 0; 1 + 0 = 1)
console.log(null + 1);       // 1 (при числовому перетворенні null стає 0; 0 + 1 = 1)
console.log(undefined + 1);  // NaN (undefined при перетворенні в число дає NaN; NaN + 1 = NaN)
console.log(0 == false);     // true (нестроге порівняння приводить обидва операнди до числа: 0 == 0)
console.log(0 === false);    // false (строге порівняння перевіряє і значення, і тип: number !== boolean)


// ==========================================
// Завдання 4: Робота з const та Object.freeze()
// ==========================================
console.log("=== Завдання 4 ===");

// Частина 1: Зміна властивостей об'єкта, оголошеного через const
const person = {
  name: "John",
  age: 30
};

person.age = 31;          // Спрацює: const захищає посилання на об'єкт, але не його внутрішні властивості
person.city = "New York"; // Спрацює: додавання нової властивості дозволене
console.log(person);      // { name: "John", age: 31, city: "New York" }

try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (переприсвоєння самої змінної const заборонене)
} catch (error) {
  console.log("Переприсвоєння const person:", error.name + " - " + error.message);
}

// Частина 2: Використання Object.freeze() для повної незмінності об'єкта
Object.freeze(person);
person.age = 40;         // Ігнорується (у strict mode викликає TypeError)
person.country = "USA";  // Ігнорується: нові властивості не додаються
console.log("Після Object.freeze():", person); // { name: "John", age: 31, city: "New York" }


// ==========================================
// Завдання 5: Функція визначення типу даних
// ==========================================
console.log("=== Завдання 5 ===");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" (відома історична особливість оператора typeof у JS)
console.log(checkType(true));      // "boolean"
console.log(checkType(undefined)); // "undefined"
