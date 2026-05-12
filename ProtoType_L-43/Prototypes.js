// let myCallName = "ankit    "
// let myCall = "Hro"

// console.log(myCallName.truelength);


let myHeros = ["kali", "sabas"]

let heroPower = {
    name: "ankit",
    class: "pass",

    getClassPower: function(){
        console.log(`class power is ${this.class}`);
    }
}

Object.prototype.ankit = function(){
    console.log("ankit is a good boy");
}

Array.prototype.HeyAnkitkr = function(){
    console.log(`this is array function`)
}


// heroPower.ankit()
myHeros.ankit()
myHeros.HeyAnkitkr()
// heroPower.HeyAnkitkr()
//-----------------------------------------------------------------
// # Inheritance

const Teacher = {
    makeArt:  true
}

const artSupport = {
    isAvailable: false 
}

const CAsupport = {
    makeWright: 'do you work',
    isAvailable: true,
    __proto__: artSupport
}

// Teacher.__proto__ = makeArt

// Morden syantax

Object.setPrototypeOf(artSupport, Teacher)

let anotherUserName = "Do Greate DO Things"

String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`True length is${this.trim().length}`);
}

anotherUserName.trueLength();