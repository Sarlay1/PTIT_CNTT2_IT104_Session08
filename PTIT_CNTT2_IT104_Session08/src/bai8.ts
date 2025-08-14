function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}

const original = { name: 'Alice', age: 30, job: 'Developer' };

console.log(partialUpdate(original, { age: 31 }));

console.log(partialUpdate(original, { name: 'Bob', job: 'Designer' }));
