// 3.setInterval(fn,delay)..........execute multiple times

//EXAMPLE-1
 
// setInterval(()=>{
//    document.writeln("<h1>whatsapp broo !!!!</h1>")
// },200);

// //EXAMPLE-2
// function view(){
//     document.writeln(`<h2>${new Date().toTimeString()}</h2>`)
// }
// setInterval(view,200);


// //EXAMPLE-3

// function displayOTP(min,max){
//     console.log(`your 4 digit otp is :${Math.floor(Math.random()*(max-min+1))+min}`);

// }
// setInterval(displayOTP,3000,1000,9999);


// 4. clearInterval(id)
let count=10;
setInterval(()=>{
    let counter=document.writeln(`<h1>${count}</h1>`)
    count--
    if(count<0){
        clearInterval(counter);
        document.writeln("<h1>time completed😎</h1>")
    }
},200)
