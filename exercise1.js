function getMinMaxAvgWithoutSort(arr) {
  let lowest = arr[0];
  let highest = arr[0];
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < lowest) {
      lowest = arr[i];
    }
    if (arr[i] > highest) {
      highest = arr[i];
    }
    sum += arr[i];
  }

  const average = sum / arr.length;

  return {
    lowest,
    highest,
    average,
  };
}

const arr = [12, 5, 23, 18, 4, 45, 32];
console.log(getMinMaxAvgWithoutSort(arr));
