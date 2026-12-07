function arrayToString(arr) {
    if (arr.length === 0) return "";
    if (arr.length === 1) return arr[0];

    const lastWord = arr[arr.length - 1];
    const otherWords = arr.slice(0, -1);

    return `${otherWords.join(", ")}, and ${lastWord}`;
}


const arr = ["apple", "banana", "cherry", "date"];
console.log(arrayToString(arr));    