console.log("--- Завдання 1 ---");
console.log(v1); // undefined (спрацював hoisting для var)
var v1 = 10;

// console.log(v2); // ReferenceError (let не піднімається як var)
let v2 = 20;

// console.log(v3); // ReferenceError (const не доступний до ініціалізації)
const v3 = 30;

console.log("--- Завдання 2 ---");
function scopeTask() {
    if (true) {
        var a = 5;
        let b = 10;
        const c = 15;
    }
    console.log(a); // виведе 5
    // console.log(b); // помилка: b видно тільки всередині if
    // console.log(c); // помилка: c видно тільки всередині if
}
scopeTask();

console.log("--- Завдання 3 ---");
console.log(5 + "5");      // "55"
console.log("5" - 2);      // 3
console.log(true + false); // 1
console.log(null + 1);     // 1
console.log(undefined + 1);// NaN
console.log(0 == false);   // true
console.log(0 === false);  // false

console.log("--- Завдання 4 ---");
const personObj = {
    name: "John",
    age: 30
};
personObj.age = 31;
personObj.city = "New York";
console.log(personObj); // Властивості змінилися успішно

// personObj = { name: "Alice", age: 25 }; // TypeError: перезапис const заборонений

Object.freeze(personObj);
personObj.city = "Kyiv"; // Нічого не змінить
console.log(personObj);

console.log("--- Завдання 5 ---");
function checkType(item) {
    const res = typeof item;
    return res;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"
