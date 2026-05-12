const  from = {
    username:"ankit",
    price: 6790,
  
     welcomeMessage: function (){
        console.log(` ${this.username}, this is my from`);
        console.log(this);
     }

}
// from.welcomeMessage()
// from.username = "sam"
// from.welcomeMessage()

// console.log(this)



// function  code(){
//     let self = "this"; // it will point
//     console.log(this.self)    // yaa work nhi krta hai function ma yaa object ma kam krta hai 
// }
// code()

  const boat = () => {
    let brandName = "BoatStly"
    console.log(this.brandName);      //  dono ma ohe rha ga arrow function laa ga na ka bda v 
  }
//   boat();

// const addThree = (nums1, nums2) => {
//            return nums1 + nums2  // ya explicitlyy return hai 
// }
// console.log(addThree(5,8))

// const addThree = (nums1, nums2) => nums1 + nums2    |-
const addThree = (nums1, nums2) => (nums1 + nums2)  // |- both are same diff is () this things      
// const addOne = (nums1, nums2) => ({username:"ankit"}) 
console.log(addThree(5,8)) 


