// 1. Пошук більшого числа
function findMax(x, y) {
    return x >= y ? x : y;
}
console.log("Max:", findMax(42, 18));

// 2. Віднімання через Function Expression
const subtract = function(x, y) {
    let res = x - y;
    return res;
};
console.log("Різниця:", subtract(50, 12));

// 3. Квадратний корінь (стрілкова функція)
const sqrt = (num) => num ** 0.5;
console.log("Sqrt(25):", sqrt(25));

// 4. Рекурсивна сума n членів геометричної прогресії
function geometricProgression(n, a, r) {
    if (n <= 1) {
        return a;
    }
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}
console.log("Сума прогресії:", geometricProgression(3, 5, 2));

// 5. Функція-замикання для ділення
function createDivider(divisor) {
    return (val) => val / divisor;
}
const half = createDivider(5);
console.log("Ділення на 5 (45):", half(45));

// 6*. Застосування колбеку до Set
function processSet(set, callback) {
    set.forEach(function(item) {
        callback(item);
    });
}
const dataSet = new Set(["a", "b", "c"]);
processSet(dataSet, (elem) => console.log("Значення:", elem.toUpperCase()));
