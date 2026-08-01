let array = [1, 2, 0, 4, 0, 5, 6];
for (let i = 0; i < array.length; i++) {
    if (array[i] === 0) {
        let left = 0;
        let right = i - 1;
        while (left < right) {
            [array[left], array[right]] = [array[right], array[left]];
            left++;
            right--;
        }
    }
}
console.log(array)