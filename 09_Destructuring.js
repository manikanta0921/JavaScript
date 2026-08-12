// !ARRAY DESTUCTURING----
//* EXAMPLE-1
const seasons=["summer","winter","rainy","spring"]
const [a,b,c,d]=seasons
console.log(a)
console.log(b)
console.log(c)
console.log(d)



//* EXAMPLE-2

//& skipping values

const movie=["athadu","pokiri","maharshi","srimanthudu"]
const [,,m]=movie
console.log(m);//maharshi

//* EXAMPLE-3

//& NESTED ARRAY
const food=["biryani",["chicken-65","mutton",["egg-manchuria","noodles",["butter-chicken"]]]]
const [,[,,[,,[bc]]]]=food
console.log(bc)


//! OBJECT DESTRUCTRING

//* EXAMPLE-1

const car={
  name1:"BMW",
  price:2000000,
  color:"black",
  nick_name:"drift-master"
}
const {color}=car   // exactly same name as key
console.log(color);


//& renaming variable
const {name1:brand,nick_name:other_name}=car
console.log(brand)//bmw
console.log(other_name)//drift-master
console.log(name1)  //Uncaught ReferenceError: name1 is not defined

//! NESTED OBJECT
//* EXAMPLE-2



//!MIXED DESTRUCTURING
//* EXAMPLE-3



