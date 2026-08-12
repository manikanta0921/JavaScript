let p=new Promise((resolve,reject)=>{
    let bookingmovieTickets=true;
    if(bookingmovieTickets==true){
        resolve("Tickets booked successfully")
    }
    else{
        reject("failed")
    }
})
console.log(p);
console.log(typeof p)  //object

p.then((success)=>{
  console.log(success)
})
.catch((fail)=>{
    console.log(fail)
})
.finally(()=>[
    console.log("done")
])