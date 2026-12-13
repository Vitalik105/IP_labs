// Завдання 1: Шахова матриця
let size = parseInt(prompt("Введіть n для матриці:"));

for (let row = 1; row <= size; row++) {
    let str = "";
    for (let col = 1; col <= size; col++) {
        str += (row + col) % 2 === 0 ? "1 " : "0 ";
    }
    console.log(str);
}

// Завдання 2: Сума ряду через while
let first = parseFloat(prompt("Введіть a:"));
let ratio = parseFloat(prompt("Введіть r:"));
let terms = parseInt(prompt("Введіть n:"));

let total = 0;
let current = first;
let seriesStr = "";
let i = 0;

while (i < terms) {
    total += current;
    seriesStr += (i === 0 ? "" : " + ") + current;
    current = current * ratio;
    i++;
}
console.log("Числовий ряд: " + seriesStr);
console.log("Сума: " + total);

// Завдання 3: Нескінченний калькулятор
while (true) {
    let action = prompt("Операція (+, -, *, /, %) або end:");
    if (action === "end" || action === null) {
        break;
    }

    let x = parseFloat(prompt("Перше число:"));
    let y = parseFloat(prompt("Друге число:"));

    switch (action) {
        case "+":
            alert(x + y);
            break;
        case "-":
            alert(x - y);
            break;
        case "*":
            alert(x * y);
            break;
        case "/":
            alert(y !== 0 ? x / y : "Ділення на нуль!");
            break;
        case "%":
            alert(x % y);
            break;
        default:
            alert("Помилка вводу операції");
    }
}
