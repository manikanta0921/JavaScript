//! Arrow Function

//* 1. Normal arrow function

const demo1=()=>{
    console.log("hello");
}
demo1();

//* 2. Explicit return arrow funnction
 // EXAMPLE-1
const msg=(bro)=>{
    return bro
}
console.log(msg("hellooo brooo"));


   // EXAMPLE-2
const pow=(a,b)=>{
return a**b
}
console.log(pow(2,3));


//* 3. implicit return arrow function------in implicit there is no return keyword and also remove curly braces
const findpow=(a,b)=>a**b
console.log(findpow(5,3));


//* 4.  single parameter-----in implicit there is no return keyword and also remove curly braces and also remove braces of parameter

const wow=a=>{        
return a
}
console.log(wow("what reyy "))


//* 5.no parameter

const heyy=_=> "hello bro"   //* in this remove parameters and replace with underscore  '_'
console.log(heyy())





