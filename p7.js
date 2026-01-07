const ar =  [1, 2, 3, 4];
const findEven = (arr) => {
    return arr.filter(num => num % 2 === 0);
}
console.log(findEven(ar));