//1. innerheight

console.log(`innerHeight is:${innerHeight}`)

// 2. innerwidth
console.log(`innerwidth is:${innerWidth}`)

//LOCATION OBJECT
//1.protocol
console.log(location.protocol);


//2.hostname
console.log(location.hostname);

//3.pathname
console.log(location.pathname);


//******* location object methods */

// 1.reload()

let bom7=()=>{
    location.reload()
}

// 2.assign()
let bom8=()=>{
    location.assign("www.flipkart.com/")
}

//3. replace()
let bom9=()=>{
    location.replace("www.amazon.com/")
}