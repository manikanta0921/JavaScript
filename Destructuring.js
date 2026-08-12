//ARRAY DESTRUCTURING

//EXAMPLE-1   (EXTRACTING VALUES)

let temples=["Sanghi","iskon","birla","sai Baba","Hanuman"];
let [a,b,c,d,e]=temples;
console.log(a,b,c,d,e);                             //Sanghi iskon birla sai Baba Hanuman


//EXAMPLE-2 (SKIPPING VALUES)

let colleges=["AVN","CVR","MALLREDDY","CMR","MARTINS"];
let[c1,,,c4,c5]=colleges;
console.log(c1,c4,c5);                                 //AVN CMR MARTINS

//EXAMPLE-3(DEFAULT VALUES)

let cars=["kia","BMW","benz"];
let[car1,car2,car3,car4="skoda"]=cars;
console.log(car1,car2,car3,car4);                 //kia BMW benz skoda

//EXAMPLE-4 (SWAPPING VALUES)
let mani="duke";
let pavan="ns200";
[pavan,mani]=[mani,pavan];
console.log(mani);              //ns200
console.log(pavan);             //duke


//****OBJECT DESTRUCTURING */
//EXAMPLE-1(EXTRACTING PROPERTIES)
let mobile={
    brand:"Google",
    model:"pixel 9a",
    color:"black",
    price:40000
}
let {brand,model,color,price}=mobile
console.log(brand,model,color,price);  //Google pixel 9a black 40000

//EXAMPLE-2(RENAMING THE PROPERTIES)

let car={
    brand:"BMW",
    modell:"m5",
    price:10000000,
    colorr:"black"
}
let{brand :Carname,modell,price:cost,colorr}=car
console.log(Carname,modell,cost,colorr);           //BMW m5 10000000 black



//EXAMPLE-3(DEFAULT VALUES)
let resturant={
    name:"mehfil",
    place:"dilsukhnar",
    food:"veg and Nonveg"
}
let{name,place,food,famousfood="biryani"}=resturant;
console.log(name,place,food,famousfood);         //mehfil dilsukhnar veg and Nonveg biryani


//EXAMPLE-4(nested object)
let telangana={
    branch1:"dilsuknagar",
    address:{
        branch2:"kphb",
        food:"biryani"
    }
}
console.log(telangana.address.branch2);
