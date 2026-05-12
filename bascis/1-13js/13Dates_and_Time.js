let myDate = new Date("01-14-2024")
// console.log(myDate)


let myNewTimeStamp = Date.now()
console.log(myNewTimeStamp)       
// comparing and combine the time and date 
console.log(myDate.getTime())  // both the value are same 
console.log(Math.floor(Date.now()/1000));  // yaa second ma aya hai value using Math.floore()

let newDate = new Date()
console.log(newDate.getFullYear() + 1)// +1 means the add one year like 2024 + 1 = 2025
console.log(newDate.getDay())

newDate.toLocaleString('default', {
      calendar: myDate,   
})
