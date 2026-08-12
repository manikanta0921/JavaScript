//SPREAD OPERATOR

//ARRAYS
//1.COPY
let colors=["black","green","grey"]
let copiedarray=[...colors];
console.log(copiedarray);               //['black', 'green', 'grey']

//2.merge

let bikes=["glamour","CBR","fz"]
let sportsbike=["duke 390","r15"]
let mergedArray=[...bikes,...sportsbike];
console.log(mergedArray);                   //['glamour', 'CBR', 'fz', 'duke 390', 'r15']

//OBJECTS
//1.copy
let tour={
    place1:"munnar",
    place2:"wayanand"
}
let copyObject={...tour};
console.log(copyObject);    //{place1: 'munnar', place2: 'wayanand'}

//2.merging

let trip={
    destination1:"thirupathi",
    destination2:"arunachalam"
}
let party={
    nightclub:"goa",
    moonwalk:"bangulure"
}
let mergedobject={...trip,...party};
console.log(mergedobject)               //{destination1: 'thirupathi', destination2: 'arunachalam', nightclub: 'goa', moonwalk: 'bangulure'}

//FUNCTION
//1.copy
function add(a,b,c){
    return a+b+c;
}
let nums=[10,20,30]
console.log(add(...nums));//60


function sub(i){
    return a=>{
        return b;
    }
    a();
}
sub();
console.log()