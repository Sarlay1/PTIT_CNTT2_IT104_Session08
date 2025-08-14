"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findElement(arr, value) {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
console.log(findElement([1, 2, 3, 4], 3));
console.log(findElement(["a", "b", "c"], "b"));
console.log(findElement([true, false], true));
console.log(findElement([1, 2, 3], 5));
