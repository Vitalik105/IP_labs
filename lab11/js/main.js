function findMax(x, y) {
    return x >= y ? x : y;
}
console.log("Max:", findMax(42, 18));

const subtract = function(x, y) {
    let res = x - y;
    return res;
};
console.log("Різниця:", subtract(50, 12));

const sqrt = (num) => num ** 0.5;
console.log("Sqrt(25):", sqrt(25));

function geometricProgression(n, a, r) {
    if (n === 0) {
        return 0;
    }
    if (n <= 1) {
        return a;
    }
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}
console.log("Сума прогресії:", geometricProgression(3, 5, 2));

function createDivider(divisor) {
    return (val) => val / divisor;
}
const half = createDivider(5);
console.log("Ділення на 5 (45):", half(45));

function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
const dataSet = new Set(["a", "b", "c"]);
processSet(dataSet, (elem) => console.log("Значення:", elem.toUpperCase()));
