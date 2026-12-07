function sumDuplicateValues(arr) {
    const frequency = {};

    arr.forEach(num => {
        frequency[num] = (frequency[num] || 0) + 1;
    });

    return arr
        .filter(num => frequency[num] > 1)
        .reduce((sum, num) => sum + num, 0);
}

let arr = [10, 20, 40, 10, 50, 30, 10, 60, 10];

console.log(sumDuplicateValues(arr));
