// 13    Find Factorial of a Number Using a Loop.


let factorial = (num) => {
    let fact = 1 ;

    for (let i=1; i <= num ; i++){
        fact = fact*i ;
    }

    return fact
}

console.log(factorial(4));
