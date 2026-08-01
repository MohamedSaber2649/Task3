let arr = [20, 1, 9, 4]
let newArray = []
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        newArray.push((arr[i] + arr[j]) + (j - i))
    }
}
console.log(newArray)
console.log(Math.min(...newArray))