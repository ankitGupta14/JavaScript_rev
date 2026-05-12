class Bike {
    constructor(email, password){
        this.email = email;
        this.password = password;
    }

    get email(){
        return `${this._email} kali@ankit.ai`
    }
    set email(alphabate){
        this._email = alphabate;
    }

    get password(){  // jab v hum getter lagya ga to humko setter laa ga na para ga tb he getter chal gaa 
        return `${this._password}ankitbabu`
    }

    set password(value){
        this._password = value
    }
}
const ankit = new Bike("ankit@gmail.com", "354678")

console.log(ankit.password)
console.log(ankit.email)

