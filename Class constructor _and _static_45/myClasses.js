// ES6

// class User {
//    constructor(username, email, password){
//      this.username = username
//      this.email = email
//      this.password = password
//    }

//    encryptpassword(){
//         return `${this.password}abc` 
//    }
//    changeUserName(){
//     return `${this.username.toUpperCase()}`
//    }
// }

// const myBigB = new User("Lemon Tea", "lemon@gmail,com", 12345)

// console.log(myBigB.encryptpassword());
// console.log(myBigB.changeUserName());

// Bhind the scene

function Suser(username, email, password){
    this.username = username
     this.email = email
     this.password = password
}

Suser.prototype.encryptpassword = function(){
    return `${this.password}abc`
}
Suser.prototype.changeUserName = function(){
    return `${this.username.toUpperCase()}`
}

const myBigC = new Suser("Tea", "tea@gmail,com", 12345)

console.log(myBigC.encryptpassword());
console.log(myBigC.changeUserName());
