// EXAMPLE-1
// let p=new Promise((resolve,reject)=>{

//     let upi=false;
//     if(upi==true){
//      resolve("payment successfull")
//     }
//     else{
//         reject("payment failed");
//     }
// })
// console.log(p);
// console.log(typeof p);

// p.then((success)=>{
// console.log(success+" "+"of rupees 10000 🪙🪙🪙🪙");
// })
// .catch((failed)=>{
// console.log(failed +" "+"due to network issue,try after sometime 🛜");
// })
// .finally(()=>{
//     console.log("phonepay ");
// })


//  PROMISE CHAINING


Promise.resolve(10)
.then((result)=>{
return result*10
})
.then((result)=>{
    return result+3
})
.then((result)=>{
    console.log(result);
})




//METHODS()

// 1.Promise.resolve()

Promise.resolve(10)
.then((res)=>{
console.log(res);
})

// 2. Promise.reject()
Promise.reject(20)
.catch((error)=>{
    console.log(error);
})


// 3. Promise.all()
Promise.all([
    Promise.resolve("HTML"),
    Promise.resolve("CSS"),
    Promise.resolve("JS")
])
.then((success)=>{
console.log(success);
})

