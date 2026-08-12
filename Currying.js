//normal function
function add1(a,b,c)
{
return a+b+c;
}
console.log (add1(10,20,30));

//curried function


function add2(a)
{
   return function(b)
    {
       return function(c)
       {
       return a+b+c;
       }
    }
}
console.log(add2(10)(20)(30));


//function currying using arrow function

let add=(a)=>(b)=>(c)=> a+b+c
console.log(add(10)(20)(30));