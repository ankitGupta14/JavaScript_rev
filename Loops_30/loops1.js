// const codingName = ["js", "python", "cpp", "html","css"]

// const value = codingName.forEach((items)=> {
//     console.log(items)
//     return items
// })

// console.log(value)

const myNums = [1,2,3,4,5,6,7,8,9,10]

// const mynums = myNums.filter((num) => num > 3) // bascially foreach function value wapas nhi daa ta hai but d.filter function value daa ta hai 
// const mynums = myNums.filter((num) => {  // this function is print empty array
//   return   num > 5        // iss ma "return" likha hai q ki yaa scope function ka andhar hai 
// })


// const myCoding = []

// myNums.forEach((num) => {
//     if (num > 5) {
//         myCoding.push(num)
//     }
// })
// console.log(myCoding)

const users = [
    {
        id: 1,
        name: "Michael Brown",
        email: "john.doe@example.com",
        registrationDate: "2023-05-01"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        registrationDate: "2023-05-10"
    },
    {
        id: 3,
        name: "Michael Brown",
        email: "sophia.garcia@example.com",
        registrationDate: "2023-05-15"
    },
    {
        id: 4,
        name: "Emily Johnson",
        email: "emily.johnson@example.com",
        registrationDate: "2023-05-20"
    },
    {
        id: 5,
        name: "Michael Brown",
        email: "michael.brown@example.com",
        registrationDate: "2023-06-01"
    },
    {
        id: 6,
        name: "Laura Wilson",
        email: "sophia.garcia@example.com",
        registrationDate: "2023-06-05"
    },
    {
        id: 7,
        name: "Daniel Martinez",
        email: "daniel.martinez@example.com",
        registrationDate: "2023-06-10"
    },
    {
        id: 8,
        name: "Sophia Garcia",
        email: "sophia.garcia@example.com",
        registrationDate: "2023-06-15"
    }
];

let usersId = users.filter((bk) => bk.id < 4 )

 usersId = users.filter((bk) => {return bk.email == "sophia.garcia@example.com"})
  usersId = users.filter((bk) => {return bk.name == "Michael Brown"})
console.log(usersId);


