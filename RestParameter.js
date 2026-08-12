// REST PARAMETER

// ! functions
function demo(...nums){
console.log(nums);          //[10, 20, 30, 40]
}
demo(10,20,30,40);

//sum of the arguements

function add(...values){
    
    let total=0;
    for(let num of values){
        total=total+num;
    }
    return total
}
console.log(add(1,2,3,4,5));  //15
console.log(add(10,20,30,40)); //100

//multiple parameters
function displayInfo(name,age,...skills){
    console.log(name);                      //Manikanta
    console.log(age);                       //22
    console.log(skills);                     // ['core java', 'sql', 'js', 'html', 'css']

}
displayInfo("Manikanta",22,"core java","sql","js","html","css")


//DESTUCTURING
// 1. array
let arr=["Manikanta",22,"core java","sql","js","html","css"]
let[a,b,...c]=arr;
console.log(a);   //Manikanta
console.log(b);   //22
console.log(c);   //['core java', 'sql', 'js', 'html', 'css']


// 2. Objects

let object={
    name:"manikanta",
    age:22,
    place:"chaitanyapuri",
    area:"laxminagar",
    pincode:500065
}
let {name,age,...address}=object;
console.log(name);    //manikanta
console.log(age);    //22
console.log(address);  //{place: 'chaitanyapuri', area: 'laxminagar', pincode: 500065}