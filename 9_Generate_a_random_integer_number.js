// 9.	Generate a random integer between two values (inclusive)

function getRandomNumber(min,max){

    let randomNum = Math.round(Math.random()* (max - min)) +min;

    console.log(randomNum);
}

getRandomNumber(10,2);





// console.log(Math.round(Math.random()));