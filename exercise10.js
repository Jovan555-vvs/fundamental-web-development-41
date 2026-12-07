function findDifference(arr1, arr2) {
    return [
        ...arr1.filter(item => !arr2.includes(item)),
        ...arr2.filter(item => !arr1.includes(item))
    ];
}

console.log(findDifference(
    [1, 2, 3, 4, 5],
    [3, 4, 5, 6, 7]
));
