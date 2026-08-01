let a = 3;
let b = 3;
let s = "264-665"
let flag = true;
if (s.length === a + b + 1 && s[a] === "-") {
    for (let i = 0; i < s.length; i++) {
        if (i === a) {
            continue;
        } else {
            if (!Number.isInteger(+s[i])) {
                flag = false;
                break;
            }
        }
    }
} else {
    flag = false;
}
console.log(flag ? "YES" : "NO")