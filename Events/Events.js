// using DOM property

let h1Tag=document.getElementById("heading")
console.dir(h1Tag);
h1Tag.onclick=()=>{
    h1Tag.style.color="white"
    h1Tag.style.backgroundColor="purple"
}
h1Tag.onclick=()=>{
    h1Tag.style.border="5px solid black"
}



//using addEventListener(event,handler,usecapture)

let pTag=document.getElementById("para")
console.dir(pTag);

pTag.addEventListener("click",()=>{
    pTag.style.color="grey"
    pTag.style.backgroundColor="black"
})
pTag.addEventListener("click",()=>{
    pTag.style.border="5px solid orange"
})

// event object
let h2Tag=document.getElementById("info")
console.dir(h2Tag)
h2Tag.addEventListener("dblclick",(e)=>{
    console.log(e)
    console.log(e.target)  //
    console.log(e.type)    //
    h2Tag.style.color="white";
    h2Tag.style.background="brown";
}) 

let form=document.querySelector("form")
form.addEventListener("submit",(e)=>{
    e.preventDefault()  ///
    console.log("form submitted");
})
