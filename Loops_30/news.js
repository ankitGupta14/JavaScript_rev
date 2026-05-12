const array = [1,2,3]

// const totalArray = array.reduce(function( acc , currval ){
//     console.log(`acc: ${acc} and currval: ${currval}`)  // this is to understand the code.
//     return acc + currval
    
// }, 0)
const totalArray = array.reduce((acc, curr) => acc+curr,  0)  // this code same as above up is smart code 
console.log(totalArray)
