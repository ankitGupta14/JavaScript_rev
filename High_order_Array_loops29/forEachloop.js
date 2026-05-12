// forEach loop in use most of the time in use only array 
// it is higher order function 

const coding = ["cpp", "javascript", "ruby", "type script", "python"]

coding.forEach(element => {
    // console.log(coding)
});

coding.forEach( (iteam, index, array) => {
    console.log(iteam, index, array); 
} )