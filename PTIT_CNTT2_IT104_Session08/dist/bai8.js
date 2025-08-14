"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate(obj, updates) {
    return { ...obj, ...updates };
}
const original = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(original, { age: 31 }));
console.log(partialUpdate(original, { name: 'Bob', job: 'Designer' }));
