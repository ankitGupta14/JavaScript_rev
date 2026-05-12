// // String is object type

const name = "kill "
const makingNo = 23                        

// console.log(name + makingNo + "value");  it is not good for pratice 

console.log(`hello my name is ${name}and i am ${makingNo} years old`) ; // using

const game =new String('ankit-shiv')
let newGame = game + 'pubg'
console.log(game, newGame);

console.log(game[0]);
console.log(newGame.__proto__);  // to check the protype of string in javascript
console.log(newGame.length) // to check the length of the string
console.log(game.toUpperCase()); // convert all letter into uppercase
console.log(game.charAt(2)); // to check the charecter postition
console.log(game.indexOf('t')); // yaa check krta hai hai ki kon sa no. pa hai 

const newString = game.substring(3,7);   // from 4th index value to 7th index value print k,  iss ma negative value nhi daa skta hai 
console.log(newString);

const anotherString = game.slice(-2,8)
console.log(anotherString);    

const greeting = '   Hello world!   ';
console.log(greeting);
console.log(greeting.trim());

const url = 'http://ankit.com//ankitkrgupta%20kill';
console.log(url.replace('%20', '$1'));     //replcae the originalurl with $1