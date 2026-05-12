// it is Object literal  all the code 

const mySys = Symbol("lala") // Symbol use krna ka liya humko square bracket ka use krna hoga 

const myUser = {
    name: "Ankit kumar gupta",
    age: 32,
    [mySys] : "lala",         // this i use symbol method 
    "Details": "tarabangla DOS",
    occupation: "Software Developer",
    city: "Dehri-on-sone",
    phoneNO: 9383233232,
    email: "ankit@amzone.com"
}
// console.log(myUser.age);
// console.log(myUser["email"])
// console.log(myUser["Details"])
// console.log(myUser[mySys])

myUser.email = "ankit@kill.com"
// Object.freeze(myUser) // 
myUser.email = "ankit@gtp@gmail.com"
// console.log(myUser)

myUser.greeting =  function(){
    console.log('Hello My Name is ankit')
}
console.log(myUser.greeting())

myUser.greetingTwo =  function(){
    console.log(`Hello My Name is ${this.name}`) // this. method acces the array
}
console.log(myUser.greetingTwo())