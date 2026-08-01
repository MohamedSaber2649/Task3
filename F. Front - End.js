let arr = [1, 2, 3, 4, 5]
let newArray = []
for (let i = 0; i < arr.length; i++) {
    newArray.push(arr.shift(), arr.pop())
} if (arr.length !== 0) {
    newArray.push(arr[0])
}
console.log(newArray)