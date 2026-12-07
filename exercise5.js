function addUniqueElement(arr, newElement) {
    if (!arr.includes(newElement)) {
        arr.push(newElement);
    }

    return arr;
}


console.log(addUniqueElement([1, 2, 3, 4], 4));

console.log(addUniqueElement([1, 2, 3, 4], 7));
