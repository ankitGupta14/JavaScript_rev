const Email = "a@gmail.com"

if (Email) {
    console.log("Got a email");
}else {
    console.log("Email is not defined");
}

// Falsy Values  
          // false, 0 , -0, BigInt 0n, "", null, undefines, NaN

// Truthy Values
    //    "false", "0", " ", {}, [], function(){}

// To check the array 
// if (Email.length === 0) {
//     console.log("array is empty");
// }

// how To check the object:-

// const emptyObj = {}
// if (Object.keys(emptyObj).length === 0 ) {
//     console.log("Object is empty")
// }

// Nullish Coalescing Operator (??): null, undefined 

let val1;
//  val1 = 90 ?? 99    // ya operation sirf first wala print krta hai
// val1 = null ?? 44
// val1 = undefined ?? 10
// val1 = null ?? undefined
val1 = null ?? 39 ?? 10 ?? undefined // isko jo v first value mila ga usko hee print kra ga 
 console.log(val1)

 // Terniary Operator :-- condition ? true : false
                     
 const market = 200
 // both are same but it is diff 
 const price = market > 100 ? console.log("High") : console.log("Low") // if market is greater than 100 then it will print high otherwise low
 market > 100 ? console.log("High") : console.log("Low") // if market is greater than 100 then it will print high otherwise low
