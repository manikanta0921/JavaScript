// METHODS
// 1. forward()
let bom10=()=>{
    history.forward()
}

// 2. back()
let bom11=()=>{
    history.back()
}

//go()
let bom12=()=>{
    history.go(3)
}

//
let bom13=()=>{
    history.go(-2)
}



//NAVIGATOR OBJECT

//properties

// 1. languages
console.log(navigator.languages)

// 2 .onLine
console.log(navigator.onLine);

//METHODS

// 1. geolocation API

navigator.geolocation.getCurrentPosition((fun)=>{
    console.log(fun);   //GeolocationPosition {coords: GeolocationCoordinates, timestamp: 1782539548277}

    console.log(fun.coords.latitude);   //17.36798395743916
    console.log(fun.coords.longitude)   //78.53724525434265
})