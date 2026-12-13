// 11.	Count vowels in a string

let string = "the quick fox"

let count = 0;

/*count vowels */

for (let i = 0; i < string.length-1 ; i++){
    if(['a','e','i','o','u'].includes(string[i])){
        count++
    }


}
console.log(count)




/* count consonent */
// for (let i = 0; i < string.length-1 ; i++){
//     if(["b", "c", "d", "f", "g", "h", "j", "k", "l", "m","n", "p", "q", "r", "s", "t", "v", "w", "x", "y", "z"].includes(string[i])){
//         count++
//     }


// }


