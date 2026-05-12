// Object Constructor or singletone  how to declar function this method

//const snapUser = new Object()  // it is a singletone object

const snapUser = {}; // it is non-singletone object

snapUser.name = "John Doe";
snapUser.age = 30;
snapUser.login = "false";

// console.log(snapUser)

const maraBhai = {
  name: "Mara Bhai",
  age: {
    love: {
      coding: {
        habit: "Yes",
        eating: "No",
        fullName: "ankit kr gupta",
        fixAge: 33,
      },
    },
  },
}; // object ka andhar define kr skta hai
// console.log(maraBhai.age.love.coding)

// combine or merge the object
const target = { a: 1, b: 2 };
const fight = { c: 3, d: 4 };

// const combinedObject = Object.assin({},target, fight)
const combinedObject = { ...target, ...fight }; // ... it is speaard method
// console.log(combinedObject);

const users = [
  {
    id: 343,
    name: "ankit",
  },
];
// users[1].id
console.log(snapUser);
console.log(Object.keys(snapUser)); // yaa line sirf array print kra ga snapUser ka []
console.log(Object.values(snapUser));
console.log(Object.entries(snapUser)); // yaa pura array ka seperate array bna daa ta hai
