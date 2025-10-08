let arr = [2, 9, 3, 6, 10, 5, 13, 1, 1];

function partition(arr, low, high){
 let pevert= arr[high]
 let index= low-1;
 for(let j=low ; j<high; j++){
  if(arr[j]>= pevert){
    index++;
    let temp=arr[index];
    arr[index]=arr[j];
    arr[j]=temp;
  }
 }
 index++
 let temp= arr[index]
 arr[index]=arr[high]
 arr[high]=temp
 return index

}

function QuickShort(arr, low, high){
  if(low< high){
    const pivortIndex= partition(arr, low, high)
    QuickShort(arr,low, pivortIndex-1)
    QuickShort(arr , pivortIndex+1, high)
    return arr;
  }
}
console.log(QuickShort(arr, 0, arr.length-1));