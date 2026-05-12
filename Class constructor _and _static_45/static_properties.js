class User {
    constructor(Username){
        this.Username = Username
    }
    logMe(){
        console.log(`USERNAME: ${this.username}`);
    }

   static createdID(){
        return   `1234`
    }
}

const ankit = new User("ankit")
// console.log(ankit.createdID());


class Book extends User{
      constructor (username, email){
      super(username)
      this.email = email
}
}
const Oneplus  = new Book("atmo", "aufoi@gma")
console.log(Book.createdID());