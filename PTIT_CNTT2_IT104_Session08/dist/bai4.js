"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = { name: "Đạt", age: 25 };
const contact = { email: "dat@example.com", phone: "0123456789" };
const merged = mergeObjects(person, contact);
console.log(merged);
