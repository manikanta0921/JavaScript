// SOME COMMON EVENTS MOSTLY USED

// 1. click
// let h1Tag=document.querySelector("#sunday");
// console.log(h1Tag)
// h1Tag.addEventListener("click",(e)=>{
//     e.target.style.color="white";
//     e.target.style.background="black";
//})

// input,change,focus,blur

// let inputTag=document.getElementById("name")
// console.log(inputTag)


// input
// inputTag.addEventListener("input",(e)=>{
//     console.log(e.target.value)
// })

// change

// inputTag.addEventListener("change",(e)=>{
//     console.log("${e.target.value}❌")

// })

//focus

// inputTag.addEventListener("focus",(e)=>{
// e.target.style.background="lightgreen";
// })

//blur
// inputTag.addEventListener("blur",(e)=>{
//     e.target.style.background="lightblue";
// })



// 5. submit

let form=document.querySelector("form");
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        console.log("form submitted")

    })


    //KEYDOWN,KEYUP
    let textarea=document.querySelector("textarea");

    //keydown
    textarea.addEventListener("keydown",()=>{
        console.log("key pressed")
    })


    //keyup

    textarea.addEventListener("keyup",()=>{
        console.log("key released")
    })

