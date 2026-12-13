// 7.	Check if a string is empty (or only spaces).

let string = "      ";

function isEmpty (string){
    if(string.trim()){
        return "not empty"
    }
    return "empty string"
}

console.log(isEmpty(string));