// METHODS

  
let movie={
    title:"maharshi",
    hero:"mani",
    ratings:"9"
}
// 1. Object.keys(obj)

console.log(Object.keys(movie));    // ['title', 'hero', 'ratings']

//2.Object.values(obj)

console.log(Object.values(movie));   //['maharshi', 'mani', '9']


//3.Object.entries(obj)

console.log(Object.entries(movie))

/* output : 

[Array(2), Array(2), Array(2)]
0: (2) ['title', 'maharshi']
1: (2) ['hero', 'mani']
2: (2) ['ratings', '9']
length: 3
[[Prototype]]: Array(0)

*/ 


//4. object.fromEntries(obj)
let trainer=[
    ['name','rahul'],
    ['subject','web']
]


console.log(Object.fromEntries(trainer));  //{name: 'rahul', subject: 'web'}


//5. Object.assign(target,source)
 // example 1
let obj1={
    name:"mehfil",
    place:"dilsukhnagar"
}
let obj2={
    famousfood:"biryani"
}
console.log(Object.assign({},obj1,obj2)); //{name: 'mehfil', place: 'dilsukhnagar', famousfood: 'biryani'}

//example 2

let str="hii "
console.log(Object.assign({},str)); // {0: 'h', 1: 'i', 2: 'i', 3: ' '}

//example 3

let arr=["html","css","js","react"];
console.log(Object.assign({},arr));  //{0: 'html', 1: 'css', 2: 'js', 3: 'react'}


console.log(Object.assign({},movie,trainer,obj1,obj2,str,arr))  
//{0: 'html', 1: 'css', 2: 'js', 3: 'react', title: 'maharshi', hero: 'mani', ratings: '9', name: 'mehfil', place: 'dilsukhnagar', …}

// 6. Object.freeze(obj)

let info={
    name:"someone",
    age:21
}
Object.freeze(info)
info.ismarried=false;
info.name="mani";
delete info.age
console.log(info);   //{name: 'someone', age: 21}



//7. Object.seal(obj)

let weekend={
    plan:"sleep",
    hours:24
}
Object.seal(weekend)
weekend.plan="eat and sleep";
delete weekend.hours
console.log(weekend)    //{plan: 'eat and sleep', hours: 24}


//CHECKING PROPERTY EXISTENCE

let juice={
    fruit:"watermelon",
    price:80,
    sugar:"less",
    ice:2
}
console.log(juice)   //{fruit: 'watermelon', price: 80, sugar: 'less', ice: 2}


// 1. inOperator

console.log("fruit"in juice); //true
console.log("something"in juice);//false
console.log("valueOf"in juice);//true     ....it also checks inherited methods..

// 2. hasOwnProperty

console.log(juice.hasOwnProperty("fruit"));//true
console.log(juice.hasOwnProperty("something"));//false
console.log(juice.hasOwnProperty("valueOf"));  //false   ....it does not check inherited methods..