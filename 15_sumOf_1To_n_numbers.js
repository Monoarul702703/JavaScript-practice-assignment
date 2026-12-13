// 15.	Find sum of numbers from 1 to n.

function sum(n){
    let sums = 0;
    for (let i =0 ; i<=n ; i++){
        sums = sums + i
    }

    return sums;
}

console.log(sum(5));