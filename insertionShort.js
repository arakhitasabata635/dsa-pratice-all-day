let arr = [2, 9, 3, 6, 10, 5, 13, 1, 1];

// function insertionShort(arr) {
//   let n = arr.length;
//   for (let i = 1; i < n ; i++) {
//     for (let j = i; j > 0; j--) {
//       if (arr[j] < arr[j - 1]) {
//         let temp = arr[j - 1];
//         arr[j - 1] = arr[j];
//         arr[j] = temp;
//       }
//     }
//   }
//   return arr;
// }

//recursiv way
function insertionShort(arr, i) {
  if (i > arr.length) return arr; 
  
  for (let j = i+1; j > 0; j--) {
    if (arr[j] < arr[j - 1]) {
      let temp = arr[j - 1];
      arr[j - 1] = arr[j];
      arr[j] = temp;
    }
  }
  return insertionShort(arr, ++i);
}

console.log(insertionShort(arr, 0));
