let arr = [2, 5, 8, 4, 7, 9, 2, 6, 9];

// function mearge(leftShortArr, rightSortArr) {
//   let temp = [];
//   let i = 0;
//   let j = 0;
//   while (i < leftShortArr.length && j < rightSortArr.length) {
//     if (leftShortArr[i] < rightSortArr[j]) {
//       temp.push(leftShortArr[i]);
//       i++;
//     } else {
//       temp.push(rightSortArr[j]);
//       j++;
//     }
//   }
//   return temp.concat(leftShortArr.slice(i)).concat(rightSortArr.slice(j));
// }

// function meargeShort(arr) {
//   if (arr.length <= 1) return arr;
//   let mid = Math.floor(arr.length / 2);
//   let leftHalf = arr.slice(0, mid);
//   let rightHalf = arr.slice(mid);
//   let leftShortArr = meargeShort(leftHalf);
//   let rightSortArr = meargeShort(rightHalf);
//   return mearge(leftShortArr, rightSortArr);
// }

// console.log(meargeShort(arr));

function mearge(left, right) {
  let temp = [];
  let i = 0;
  let j = 0;

  while (left.length > i && right.length > j) {
    if (left[i] < right[j]) {
      temp.push(left[i]);
      i++;
    } else {
      temp.push(right[j]);
      j++;
    }
  }
  return temp.concat(left.slice(i)).concat(right.slice(j));

}
 function meargeShort(nums) {
    if (nums.length <= 1) return nums;
    let mid = Math.floor(nums.length / 2);
    let leftHalf = nums.slice(0, mid);
    let rightHalf = nums.slice(mid);
    let leftShortArr = meargeShort(leftHalf);
    let rightShortArr = meargeShort(rightHalf);

    return mearge(leftShortArr, rightShortArr);
  };

var sortArray = function (nums) {  
  return meargeShort(nums)
};
console.log(sortArray(arr));
