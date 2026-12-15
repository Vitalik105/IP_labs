console.log(v1);
var v1 = 10;

let v2 = 20;

const v3 = 30;

function scopeTask() {
    if (true) {
        var a = 5;
        let b = 10;
        const c = 15;
    }
    console.log(a);
}
scopeTask();

console.log(5 + "5");
console.log("5" - 2);
console.log(true + false);
console.log(null + 1);
console.log(undefined + 1);
console.log(0 == false);
console.log(0 === false);

const personObj = {
    name: "John",
    age: 30
};
personObj.age = 31;
personObj.city = "New York";
console.log(personObj);

Object.freeze(personObj);
personObj.city = "Kyiv";
console.log(personObj);

function checkType(item) {
    const res = typeof item;
    return res;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));
