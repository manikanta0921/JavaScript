console.log(Math);    //Math {abs: ƒ, acos: ƒ, acosh: ƒ, asin: ƒ, asinh: ƒ, …}

//PROPERTIES

//1. pi
console.log(Math.PI);  //3.141592653589793

//2. E
console.log(Math.E);   //2.718281828459045

//3. SQRT2
console.log(Math.SQRT2);  //1.4142135623730951

//METHODS

//1. round()
console.log(Math.round(2.3456));//2
console.log(Math.round(2.5456));//3
console.log(Math.round(2.9456));//3

//2. floor()
console.log(Math.floor(1.3));  //1  
console.log(Math.floor(1.8));  //-1
console.log(Math.floor(-1.3));  //-2
console.log(Math.floor(-1.8)); //-2

//3.ceil()
console.log(Math.ceil(1.3));  //2
console.log(Math.ceil(1.8));  //2
console.log(Math.ceil(-1.3));  //-1
console.log(Math.ceil(-1.8)); //-1

//4. trunc()   .....reoves decimal values

console.log(Math.trunc(1.3));  //1
console.log(Math.trunc(-1.3));  //-1

//5.abs()....absolute.....converts negative to positive

console.log(Math.abs(-1.3));   //1.3

//6.sqrt()

console.log(Math.sqrt(4));  //2
console.log(Math.sqrt(8));  //2.8284271247461903
console.log(Math.sqrt(100));//10

//7. cbrt()
console.log(Math.cbrt(9)); //2.080083823051904
console.log(Math.cbrt(125));//5
console.log(Math.cbrt(100));//4.641588833612779

//8. pow()
console.log(Math.pow(2,3))  //8
console.log(Math.pow(4,4))//256
//or can exponential operator
console.log(2**3)  //8
console.log(4**4)  //256


//9.min()
console.log(Math.min(5,3,7,9,2,4));//2

//10.max()
console.log(Math.max(5,3,7,9,2,4));//9

//11.sign()   ...it returns 1 if it is positive else returns -1 if it is nagative ..or else returns 0
console.log(Math.sign(12));//1
console.log(Math.sign(-12))//-1
console.log(Math.sign(0))//0
console.log(Math.sign(-0))//-0  .....bug

//12.random()
console.log(Math.random())// always it returns new values from 0 to 1....0 is included....1 is excluded...

//GENERATING RANDOM NUMBERS

//random number between 0 to 9
console.log(Math.floor(Math.raandom)*10);


//NUMBER FORMATTING

//tofixed()

let num=2.3456789876543;
console.log(num.toFixed(3))  //2.346

