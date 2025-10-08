let arr = [2, 9, 3, 6, 10, 5, 13, 1, 1];
let n = arr.length;
function bubbleShortRecursive(arr , n) {
  if(n==1) return arr;
  for (let j = 0; j < n - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      let temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
    }
  }
 return bubbleShortRecursive(arr, n-1);
}

console.log(bubbleShortRecursive(arr, n));
console.log(arr);
