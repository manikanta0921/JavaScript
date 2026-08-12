// *** ACCESSING THE ELEMENTS

console.dir(document);    //#document

//1. getElementById()
let hTag=document.getElementById("hTag");
console.log(hTag)                        //returns the single element


// 2. getElementByClassname()           //returns the multiple element in form of array
let imgTag=document.getElementsByClassName("hii")
console.log(imgTag)                             //HTMLCollection []
 

//3. getElementByTagname()              //returns the multiple element
let pTag=document.getElementsByTagName("p")
console.log(pTag);                        


// 4. queryselctor()                        //returns the single element

//ID
let q=document.querySelector("#hTag");
console.log(q);

//classname
let r=document.querySelector(".hii");
console.log(r);

//tag
let p=document.querySelector("p");
console.log(p);

// 5. queryselectorAll()                        //returns the multiple element in form of array

//ID
let x=document.querySelectorAll("#hTag");
console.log(x);

//classname
let y=document.querySelectorAll(".hii");
console.log(y);

//tag
let z=document.querySelectorAll("p");
console.log(z);
