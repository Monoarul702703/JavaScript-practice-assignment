// 12.	Capitalize the first letter of every word.

let string = "The quick brown fox jumps over the lazy dog";
let reversed = " "
let wordArray = string.trim().split(" ");

for(let item of wordArray){

    let upper = item[0].toUpperCase();
    let lower = item.slice(1)

    let word = upper + lower ;
    reversed = reversed + " " + word;
}

console.log(reversed);
