const promiseOne = new Promise(function(resolve, reject){
 // Do an async task
 // Db calls, Cryptograph, Networks
    setTimeout(function(){
        console.log('the task is running')
        resolve()  // iska kam hai dono ko connect krna bs 
    }, 1000);
})
promiseOne.then(function(){ // ya jo resolve hai na woo .then use kr rha hai but dono ko connect krna ka liya resolve() ka use kra ga in uper wala function ma..
    console.log('the task is done')
})


new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("task is rejected")
        resolve() 
    },1000)

}).then(function(){
    console.log("task is rejected 2");
})


const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "ankit_04", password: "123456y7", frogetpass: "forget the passcode"})
    }, 1000)
})
promiseThree.then(function(user){
    console.log(user)
})


const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "ankit kumar", pass: "123456", for: "give me otp"})
        }else {
            reject("Error: somethings went wrong") 
        }
    },1000)
})

promiseFour.then((user) => {
    console.log(user);
    return user.username;
}).then( (username) => {     // this method is call chaining jo wopar hai ohe nicha print hoga
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The promise is resolve"))   // this method work all ya by defult run hota hee hai


const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "raja bauu", pass: "123456", for: "give me otp"})
        }else {
            reject("raja is wrong") 
        }
    },1000)
})

// Note:- async await direct error handel nhi kr skta hai  iska liya humko trycatch ka use krna hai

async function ScanedpromiseFive (){
    try {
        const response = await promiseFive  // promise is object 
    console.log(response);
    } catch (error) {
        console.log(error)
    }
}
ScanedpromiseFive()


// async function  getAllUser(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typincode.com/users')
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("Error:", error)
//     }
// }
// getAllUser()
 

fetch('https://jsonplaceholder.typincode.com/users')
.then((response) => {
      return response.json
})
.then((data) => {
      console.log(data);
})
.catch((error) => console.log(error)) 

// L -- 41 in ipad 
