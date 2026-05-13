//  Stack(Primitive(copy daa ta hai)) {Heap(Non-Primitive) = Reference daa ta hai } 

//   ********EXAMPLES ****************

let userAnkit = "ankitgupta14"

let userIpad = userAnkit
userIpad = "using apple pencile making notes"

// console.log(userIpad);
// console.log(userAnkit);

let userOne = {
    email: "kali@gmail.com",
    pasword: "2345"
}

let userTwo = userOne 

userOne.email = "ankit@user.in"

console.log(userOne.email);
console.log(userTwo.email);
