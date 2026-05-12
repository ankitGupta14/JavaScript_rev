// set ma value  daa na para ga like set(value) like that 

function User(email, password){
    this._email = email;
    this._password = password;
}

Object.defineProperty(this, 'email',{
    get: function(){
       return  this._email.toUpperCase();
    },
    set: function(value){
        this._email = value
    }
})
Object.defineProperty(this, 'password',{
    get: function(){
        this.password.toUpperCase()
    },
    set: function(value){
        this._password = value
    }
})

const kali = new User("asdfg@sdfgh", "23456")
console.log(kali._email)
console.log(kali._password)