const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

console.log(descripter);

// console.log(Math.PI)
// Math.PI = 5
// console.log(Math.PI)

const Coffee ={
    name: "Cold coffee",
    price: "450",
    isAvailable: true,

    orderCoffee: function(){
        console.log(`Coffee is not ready give me some time at least 5 min`)
    }
}
console.log(Object.getOwnPropertyDescriptor(Coffee, "name"))
 
Object.defineProperty(Coffee, "name", {
   // writable: false,
    enumerable: true,
})
console.log(Object.getOwnPropertyDescriptor(Coffee, "name"))

 for (let [key, value] of Object.entries(Coffee)) {
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`)
    }
}