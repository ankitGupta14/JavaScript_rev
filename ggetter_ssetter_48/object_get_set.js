const User = {
    _username: "Advik", 
    _password: 2345,
    _age: 34,

    get username(){
        return this._username.toUpperCase()
    },

    set username(value){    // it is not 
        this._username = value
    }
}
const myName = Object.create(User)
console.log(myName.username)
