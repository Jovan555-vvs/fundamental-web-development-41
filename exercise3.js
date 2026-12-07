function getSecondSmallest(numbers) {
    const uniqueNumbers = [...new Set(numbers)];
    uniqueNumbers.sort((a, b) => a - b);

    return uniqueNumbers[1];
}

console.log(getSecondSmallest([5, 3, 1, 7, 2, 6]));