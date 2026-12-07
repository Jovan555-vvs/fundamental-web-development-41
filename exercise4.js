function sumArrays(arr1, arr2) {
    return arr1.map((value, index) => value + arr2[index]);
}

console.log(sumArrays([1, 2, 3], [3, 2, 1]));