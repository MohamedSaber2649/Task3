let arr = [1, 2, 3, 4]
let count = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1 )) count++
}
console.log(count)
//-----------------------------OR----------------------------
let array = [1, 2, 3, 4];
let total = 0;
for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
        if (arr[i] + 1 === arr[j])
        total++;
    }
}
console.log(total);
//But the second solution has o(n**2) it's not efficient