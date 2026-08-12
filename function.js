// function outer(){
//     console.log("Outer function");
//     return function inner(){
//         console.log("Inner function");
//     }
// }
// // 1 st way of execution
// let result=outer();
// result();
// // 2 st way of execution
// outer()()



// example 2
let anything=()=>{
    const name="yasin";
    return ()=>{
        const subject="SQL";
    return ()=>{
const duration=30;
    return ()=>{
        return "My name is "+name+",I teach "+subject+" in "+duration+" days.";
    }
}
}
}
console.log(anything()()()());