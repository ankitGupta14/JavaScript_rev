function SetuserName(username) {
    // complex DB calls
    this.username = username
    console.log("called")
}

function createUser(username, email, pass ){
    SetuserName.call(this, username) // so it is call method .call
    this.email = email
    this.pass = pass
}

 const Coffe = new createUser("ankit", "gmail@com", "1234")
 console.log(Coffe)