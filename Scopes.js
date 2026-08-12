//! 1. Global Scope:
// var a=10;
// let b=20;
// const c=30;


//Accessing outside function:
// console.log(a);
// console.log(b);
// console.log(c);


//accessing inside function:

// function functionName(){
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// functionName();      //function calling statement...in js function will execute when it is called

//accessing inside block:

// {
// console.log(a)
// console.log(b)
// console.log(c)
// }


//global scope vs script scope
// console.log(window.a) //10
// console.log(window.b)  //undefined
// console.log(window.c)  //undefined




//function scope or local scope:


// function f1(){
// {
// var name1="msd";
// let name2="raina";
// const name3="rutu";
// }
// console.log(name1);   //var follows function  o/p: msd
// console.log(name2);   //let follows block      error: Uncaught ReferenceError: name2 is not defined
// console.log(name3);   //const follows block     error:Uncaught ReferenceError: name3 is not defined
// }
// f1()



//block scope:


// {
//     var player1="samson";
//     let player2="rutu";
//     const player7="msd";
//     //accessing inside block
//     console.log(player1);
// console.log(player2);
// console.log(player7);
// }
// //accessing outside block
// console.log(player1);  //samson    var is accessing ...so it does not follow block scope
// console.log(player2);  //Scopes.js:66 Uncaught ReferenceError: player2 is not defined
// console.log(player7);  //Scopes.js:66 Uncaught ReferenceError: player3 is not defined




//Lexical scope : function inside another function....parent values can inherit to child...but not child to parent.

function outer(){
    var v1="car";
    function inner()
    {
console.log(v1);
    }
    inner();    //calling inner function

}
outer();      ////calling outer function




