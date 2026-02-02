
const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


// Reverse Using "Reverse Function"
// number.reverse();


// "Push()" Add New Element At The End Of Line.
// "UnShift()" Add New Element At The Start Of Line.

// "Pop()" Remove Element At The End Of Line.
// "Shift()" Remove Element At The Start Of Line.


// Reverse Using "For-Of Loop" + "Push , Pop" "Shift , UnShift"
// let rever_sed = [];

// for(const num of number){
//     rever_sed.push(num);
//     rever_sed.unshift(num);

// }
// console.log(rever_sed);


// Reverse Using "For Loop"
// const ultaNumber = [];

// for ( i = 0; i<number.length; i++){
//     let allNum = number[i];
//     ultaNumber.unshift(allNum);
// } console.log(ultaNumber);


// Reverse Using Decremental Loop
const revNumber = [];

for (let num = number.length -1; num >=0; num--){
    const allNum = number[num];
    revNumber.push(allNum);
}

console.log(revNumber)