// primitive data types
// 1.String, 2.Number, 3.Boolean, 4.Null, 5.Undefined, 6.Symbol 7.BigInt

// Symbol data types  example  
const id = Symbol("3456789")
let ankitId = Symbol("3456789")

console.log( id === ankitId);  //output: false

// Non-Primitive DataTypes  
// 1.Array, 2.Object, 3.Functions 

const bottleWater = ["ankit"]  // array

{
    name: "water"       //Object
    age: "44"        
}

const myFunction = function(){       // Functions
    console.log("ankit");        
}

