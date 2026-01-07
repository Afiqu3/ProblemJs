const str = "hello";
function reverseString(s) {
    return s.split("").reverse().join("");
}
console.log(reverseString(str));