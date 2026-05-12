// let a = 67
// const b = 56
// var c = 98678

// var c =78   var not use 
let a = 6
const b  = 878 
if (true) {
    let a = 67
    const b = 56
    // console.log("value: ", 67)
    // console.log("value:", 6767)

}
//console.log(a);
//console.log(b);
// console.log(c);


//---------------Nested scope----------------------------

function one(){
      const username = "ankit"
          
      function two (){
        const user = "kit"
        console.log(username)
      }
    //   console.log(user)
      two()
}
// one();

if (true) {
    const pagal = "hope"
    if (true) {
        const panti = " doing well"
        console.log(pagal + panti);
    }
}


//++++++++++++++++++++++++++ intersting +++++++++++++++++++++++++++++++++++++++++++++++

console.log(addtwo(6))
function addtwo(num){
    return num +1 
}

console.log(addone(5))                   
const addone = function (num){     // ya value access nhi hoga q ki yaa hum bhar acess kar rha hai
    return num+2;
}