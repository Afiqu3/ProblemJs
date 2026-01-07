const ar = [1, 2, 2, 3, 4, 4];
const removeDuplicates = (arr) => {
    return [...new Set(arr)];
}
console.log(removeDuplicates(ar));