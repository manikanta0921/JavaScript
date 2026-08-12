// BigInt
let account_n0=1234567898765432n;
console.log(account_n0);


// Symbol

let name=Symbol("mani");
let java=Symbol("mani");
console.log(name);   //mani
console.log(java);   //mani
console.log(name==java);//false


// Number

let number=123;
console.log(number)
console.log(typeof number)

// strings
let heehee="mani";
console.log(heehee);
console.log(typeof heehee);

//boolean
let csk=true;
let rcb=false;
console.log(csk); //true
console.log(rcb);  //false

//undefined
let ipl;
console.log(ipl);
console.log(typeof ipl);// undefined

//null
let T20=null;
console.log(T20);
console.log(typeof T20);//object history bug



// Non-primitive datatypes

// object
let details={
    name:"mani",
    age:21
}
console.log(details);


// Array
let colours=["black",1,"red"]
console.log(colours);

// function
function message()
{
    console.log("hello");  
}
message();           //calling the function
message();