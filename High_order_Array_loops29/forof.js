// forof loops

// ["", "" ,""]
// [{},{},{}]

const arr = [3,4,2,5,6]

for (const nums of arr) {
    // console.log(nums)
}

const greeting = "Hello world"

for (const gree of greeting) {
    // console.log(`Every strings ${gree} `)
}

//--------------------------------------------------------------------------
// "Maps" in just like array not exact is array but similar to array
  // it is unique value retune and pairs of key value
const map = new Map()

map.set("an", "Ankit")
map.set("ma", "Maa")
map.set("an", "ankit") // ya return nhi kra ga q ki yaa doo bara hai issliya isko call nhi kra gaa
// console.log(map)

for (const [key, value] of map) {
    console.log(key, value)
}

const myObject = {
        'ankit' : "kali",
        'maa' : "maa",
}
// for (const [key, value] of myObject) {   ---// ya object ka liya {"forof loop"} kam nhi kra ga koe or tarika hai laken iss sa kam nhi kra ga 
//     console.log(key, value)
// }

 