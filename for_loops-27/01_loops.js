// Loops ko yaa v bolta hai "iterations"

//for loops

for (let i = 0; i < 10; i++) {
    const element = i;
    if (i == 6) {
        // console.log("good")
    }else if (i <=8)
        // console.log("ankit")
    {                                //else{
        // console.log("hello")
    }
    // console.log(element)
}

for (let i = 0; i < 10; i++) {
    // console.log(`outer loop value: ${i}`);
     for (let j = 0; j < 10; j++) {
        // console.log(`Inner loop value ${j} and outer loop value ${i}`)
    //    console.log(i + '*' + j + '=' + i*j)
     }
    
}

let myArray = [ "ankit", "mohit", "sara", "kali", "sanjeev"]
//   console.log(myArray.length)
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    // console.log(element);
}
 //-------------------Break and continue -------------------------
 
 //++++++++++++++++++Break+++++++++++++++++++++++++
// for (let index = 1; index <= 20; index++) {
//     if (index == 5) {
//     console.log(`Dected is ${index}`);
//     break;
//     }
//    console.log(`value of  index is ${index}`)
    
// }

//----------------Continue-------------------------
for (let index = 1; index <= 20; index++) {
    if (index == 5) {
    console.log(`Dected is ${index}`);
   continue;   // skip the 5 because of ek bara mafa uska bda chal ga
    }
   console.log(`value of  index is ${index}`)
    
}