/* 16.	Find largest number in a array */ 

let array = [10 , 5 , 8 , 7 ,2];

let max = array[0]

for(let i = 0; i > array.length ; i++){
    
    if(array[i] < max){
        max = array[i]
    }
    
}

console.log(max);


/* Find smallest number in a array */


// let array = [10 , 5 , 8 , 7 ,2];

// let min = array[0]
// for(let i = 0; i < array.length ; i++){
//     if(array[i] < min){
//         min = array[i]
//     }
// }
// console.log(min);