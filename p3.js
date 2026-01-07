const str ="madam";
function isPalindrome(s) {
    const reversed = s.split("").reverse().join("");
    return s === reversed;
}
console.log(isPalindrome(str));