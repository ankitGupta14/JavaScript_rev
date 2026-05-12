const myObject = {
       js: "javascript",
       cpp: "c++",
       css: "styling",
       html: "html index"
}

// forin loop  method:------------
for (const key in myObject) {
//    console.log(key, myObject[key])
}

const lib = ["js","cpp", "tailwind css", "index"]

for (const key in lib) {
   console.log(lib[key]) // sirf hum key ko print krwa ga to uska key value aya ga 
}

