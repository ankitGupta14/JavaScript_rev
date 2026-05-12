const user = {
    name: 'John',
    age: 30,
    place: "Delhi",
    
    getUserDetails: function(){
        //console.log("Goto user details from database")
       // console.log(`Username: ${this.name}`)
    //    console.log(this)
    }
}
    // console.log(user.name)
    // //console.log(user.getUserDetails());
    // console.log(this)


  function User(name, age, place){
       this.name = name
       this.age = age
       this.place = place

this.greeting = function(){
    console.log(`Hello ${this.name} you are ${this.age} years old and you are`)
}
       return this
  }
  const userOne = new User("ankit", 12, true)
  const userTwo = new User("ak",34, false)
  console.log(userOne)
  console.log(userTwo)