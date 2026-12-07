function insertWithMaxSize(maxSize, ...numbers) {
    return numbers.slice(0, maxSize);
}

console.log(insertWithMaxSize(5, 5, 10, 24, 3, 6, 7, 8));