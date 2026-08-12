//! Var ,Let and Const --------- are keyword used to declare the variables.




//* 1. declaration without initialization

// var a=10;
// let b=20;
// const c=30;
// console.log(a)   //10
// console.log(b)   //20
// console.log(c)  //30

//* 2.Re-initialization

// var animal="lion"
// animal="tiger"
// console.log(animal);  //tiger

// let wish="bro"
// wish="hii"
// console.log(wish);  //hii

// const fruit="mango"
// fruit="watermelon"
// console.log(fruit);    //! Uncaught TypeError: Assignment to constant variable.


//* 3.re-Declaration

// var temple="birla"
// var temple="tirumala"
// console.log(temple)   //tirumala


// let wines="oc"
// let wines="red label"
// console.log(wines);   //! Uncaught SyntaxError: Identifier 'wines' has already been declared



// const area="chaitanyapuri"
// const area="andhra pradesh"
// console.log(area);       //!  Uncaught SyntaxError: Identifier 'area' has already been declared 



//* 4.Scopes---- function scope and block scope

// function demo(){
//     {
//         var car="bmw";
//         let price=2000000;
//         const milage="10km";
//     }

//     console.log(car);   //bmw
    // console.log(price); //!01_VarLetConst.js:59Uncaught ReferenceError: price is not defined at demo
   // console.log(milage);//! Uncaught ReferenceError: milage is not defined at demo
   
// }
// demo()

