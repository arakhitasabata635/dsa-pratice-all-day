let arr= [2,9,3,6,10,5,13,1,1]



function selectionShort(arr){

  let n=arr.length;
  //devide a small n-1 size array using index
  for(let i=0; i<n-2;i++){
    //check the minimum elemnent using while loop and swap the element
    let min= i;
    let swap= 0;
    let j=i;
    while(j<n-1){
      if(arr[j]>arr[min]){
        min=j;
      }
      j++
    }

    //swap number
    let temp= arr[i];
    arr[i]=arr[min];
    arr[min]=temp;

  }
  return arr;

  
}
console.log(selectionShort(arr));