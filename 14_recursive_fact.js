// 14.	Find factorial (recursive version).


function recursiveFact(num){

    if(num < 1){
        return 1
    }

    return num * recursiveFact(num -1)
}

console.log(recursiveFact(4))