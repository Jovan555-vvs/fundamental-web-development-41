function sumNumbers(mixedArray) {
    let total = 0;

    for (let i = 0; i < mixedArray.length; i++) {
        if (typeof mixedArray[i] === "number") {
            total += mixedArray[i];
        }
    }

    return total;
}

const mixedArray = ['3', 1, 'string', null, false, undefined, 2];

console.log(sumNumbers(mixedArray));