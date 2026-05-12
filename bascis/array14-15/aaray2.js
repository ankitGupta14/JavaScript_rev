const friends = [ "ankit", "rahul", "sakansa"," killer"]
const lateFriends = ["rahul", "kataa", "subasa"]

// friends.push(lateFriends)
// console.log(friends) // iss ma kuch v print kr daa ga bs like ekk hee ma array ko print kr daa ga 
// console.log(friends[2][3]) // iss ma hum jo chiya woo hum daa ga value 

// const allFriends=friends.concat(lateFriends) //Combines two or more arrays. This method returns a new array without modifying any existing arrays.
// console.log(allFriends)

const kil = [...friends, ...lateFriends]  // spreade method 
// console.log(kil);

const mama = [4,5,3,[2,5,1],5,3,[0,9,8],4,2]
const bhaja = mama.flat(Infinity) // it is flat method to combine the all array 
// console.log(bhaja);

console.log(Array.isArray("ANKIT"))
//convert to array using from method 
console.log(Array.from("ANKIT")) // yaa array ka form ma daa ga  
// from method use kr ka hum object ko array nhi bna ksta hai ex- {name: "ankit"}