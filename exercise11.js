function getPrimitiveValues(arr) {
    return arr.filter(
        item => item === null || (typeof item !== "object" && typeof item !== "function")
    );
}

let arr = [1, [], undefined, {}, "string", {}, []];

console.log(getPrimitiveValues(arr));