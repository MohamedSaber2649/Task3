let arr = [4, 1, 3, 10, 8];
let minIndex = arr.indexOf(Math.min(...arr));
let maxIndex = arr.indexOf(Math.max(...arr));
[arr[minIndex], arr[maxIndex]] = [arr[maxIndex], arr[minIndex]];
console.log(arr);