let arr = [2, 9, 3, 6, 10, 5, 13, 1, 1];

function bubbleShort(arr) {
  let n = arr.length;
  for (let i = n - 1; i > 0; i--) {
    console.log("hii");
    for (let j = 1; j <= i ; j++) {
      
      if (arr[j] < arr[j - 1] ) {
        let temp = arr[j - 1];
        arr[j - 1] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}

console.log(bubbleShort(arr));
