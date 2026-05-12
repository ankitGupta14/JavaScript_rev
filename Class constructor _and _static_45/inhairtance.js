class User {
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }
}

class Student extends User{
    constructor(username, email, password){
        super(username)
      this.email = email
      this.password = password
    }

    addCourse(){
        console.log(`Buy the course${this.username}`)
    }
} 

const Coffee = new Student(" coffee", "coffee@gmail.com", "coffee123")

Coffee.addCourse()

const ColdCoffee = new User("karan", "asd@gmail", 1234)

ColdCoffee.logMe()

console.log(Coffee instanceof User) // instanceof key is to check the Coffee === Student like that

