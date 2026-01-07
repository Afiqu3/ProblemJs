const str = "hello world";
const capLatter = (s) => {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
console.log(capLatter(str));