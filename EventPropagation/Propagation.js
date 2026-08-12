let inner=document.getElementById("inner");
let outer=document.getElementById("outer");

outer.addEventListener("click",()=>{
    alert("Outer Div Clicked");
});

inner.addEventListener("click",()=>{
    alert("Inner Div Clicked");
    //event.stopPropagation(); // This will stop the event from propagating to the outer div
});