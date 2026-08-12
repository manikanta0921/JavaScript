//1.SetTimeout(fun,delay).............execute only once

//EXAMPLE- 1
// setTimeout(()=>{
// console.log("good morning!!")
// },3000);

//EXAMPLE-2
// function welcome(){
//     console.log("hii")
// }
// setTimeout(welcome,2000)

// //EXAMPLE-3
// function display(name){
//     console.log(`hi ${name},how are you`)
// }
// setTimeout(display,4000,"buddy");





//2. clearTimeout(id)



let football=setTimeout(()=>{
    document.writeln("<h1>lets talk about football</h1>")
},6000)

setTimeout(()=>{
    clearTimeout(football)
    document.writeln("<h1>its not time to talk </h1>")
},2000)