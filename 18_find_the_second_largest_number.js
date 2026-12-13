let array = [3 , 5 , 6 , 7 , 10 , 8];

let Largest = -Infinity;

let SecondLargest = -Infinity;


for(let item of array){
    if(item > Largest){
        SecondLargest = Largest;
        Largest = item;

    }

    else if(item > SecondLargest && item !== Largest){
        SecondLargest = item;
    }
}

console.log(Largest)
console.log(SecondLargest)
