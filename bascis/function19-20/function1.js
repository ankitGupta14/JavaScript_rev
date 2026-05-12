// function with object------------------------------------------------------------

function buddy(){
    console.log("a")
    console.log("n")
    console.log("k")
    console.log("i");
    console.log("t");
}
// buddy();

function diviedTwoNo(no1, no2){
// let result = no1 / no2    
// return result
// console.log(no1 / no2)    // return ka bhar kuch v print nhi hota hai bs agar iss ko print krna wa na hai to return ka upar likha na hoga 

return no1 / no2   // direct asa b print kr skta hai 

}
const result = diviedTwoNo(6 , 3);
// console.log("Result: ", result)
//-----------------------------------------------------------------------------

function userDel(username = "ankit"){  // yaa pa to user ka value daa skta hai 
    if (!username) {
        console.log("Enter a user name")
        return
    }
          return `${username} just logined`
}
// console.log(userDel("ankit"))
console.log(userDel("ki"))   // yaa  pa daa skta hai laken dono ma sa koe ek value pass hoga


function totalCartPrice(...num1){  // ... this is rest oprator 
      return num1
}
console.log(totalCartPrice(200,500,600,300,900,1000));

const user = {
    username: "ankit",
    price: 333   // agar hum iss ma hum sirf 's' add kr to yaa undefined show kra ga 
}
function  lightUser(anyobject){
           console.log(`username is ${anyobject.username} price name is ${anyobject.price}`);
}
lightUser(user);
// it is second method for pass the function in object 
lightUser({
    username: 'an',
    price: 45679
})

// same as the array pass with function 

const newArray = [784,466,654,123]

function kuchbhi(getankit){
    return getankit[2]
}
console.log(kuchbhi (newArray))            // both are same i run diff types
console.log(kuchbhi([784,466,654,123]))  // both are same i run diff types
