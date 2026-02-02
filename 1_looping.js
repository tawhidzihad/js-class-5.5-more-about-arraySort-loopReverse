/*************Looping Technique***********************
 *
 *****00: For-Of Loop =      For Array + String.
 *****00: For-In Loop =      For Object.
 *
 *************************************
 *
 *****01: For Loop =         Calculation Based Loop.
 *****02: While Loop =       Condition Based Loop.
 *****03: Do While Loop =    First Loop Then Condition.
 *
 */

const friends = ["Elon", "Bill", "Mark", "Waren"]; // Array type data , but inside data is string.

for (const friend of friends) {
  // console.log(friend);
}

for (let i = 0; i < friends.length; i++) {
  // console.log(i);
//   console.log(friends[i]);
}

const numbers = ['a', 'b', 'c', 'c', ];

let indexCounter = 0;
while(indexCounter < numbers.length){
    // console.log(indexCounter);
    let outpu = numbers[indexCounter];
    indexCounter +=1;

    console.log(outpu);
}



