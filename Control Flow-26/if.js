// If statement concepce

// const temp = 41

// if (temp === 41) {
//     console.log("less tha 50");
// } else{
//         console.log("temp is greater than 50")
// }
// console.log("Excuted");

// <, > <=, >=, ==, ===, !=, !==   -----------it is Operator  


// const marks = 300
// if (marks > 200) {
//     // var username = "flyy"   { var jo hai dono jagha print hoga andhar v bhar v iss liya hum 'var' ka use nhi krta hai sirf "let" or "const" ka use krta hai } 
//     let username = "Fly"
//     console.log(`user marks: ${username}`)
// }
// console.log(`user marks: ${username}`)   "var" print only this 


 const blance = 3000
// if(blance > 900) console.log("tetst"), console.log("test2");  it is not good pratice just ex ok

const goodBoy = true
const badBoy = true
const goodEmail = false
const fakeEmail = true

if (goodBoy && badBoy) {              // iss ma dono ture 
    console.log("Both are netural")
}
if (goodEmail || fakeEmail) {                   // isss ma yay to true ya to false 
        console.log("Good email is print")
}
