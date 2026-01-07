const ar =  [1, 2, 3, 4];
const sumArray = (arr) => {
    return arr.reduce((acc, val) => acc + val, 0);
}
console.log(sumArray(ar));