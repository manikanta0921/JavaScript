// 1.foreach(fn(element,index,array))

// let teams=["India","australia","newzealand"];
// teams.forEach((ele,index,array)=>{
//     console.log(ele.toUpperCase())
   // //console.log(ele);
   // //nsole.log(ele[0]);
//     console.log(`${ele}🏏`);
//     console.log(ele.at(0));
//     console.log(ele.array)//undefined
//     console.log(array);        //['India', 'australia', 'newzealand']
//     console.log(ele.length);// returns number of characters in each word
//     console.log(teams.length);//3

// })



//2.map((fn(element,index,array))



//3.filter(fn(ele,index,array))


// let arr3=[10,50,20,60,90];
// let result=arr3.filter((ele)=>{
//    return (ele>40)
// });
// console.log(result);

// let arr3=[10,50,20,60,90];
// let result=arr3.filter((ele,index)=>{
// return (index>2)
// });
// console.log(result);


//4.find(fn(ele,index,array))

// let num=[10,50,20,60,90];
// let result2=num.find(ele=>(ele>30));   ////returns first occurence
// console.log(result2);


//5.some(fn(ele,index,array))

// let numm=[1,4,6,8,3];
// let result3=numm.some((ele)=>{   //if any one ele is present it returns true.
//     return (ele>3)
// });
// console.log(result3);


//6.every(fn(ele,index,array)

// let hii=[1,4,6,8,3];
// let result4=hii.every((ele)=>{    //every ele should be present.
//     return (ele>3)
// })
// console.log(result4);

//7.reduce(fn(accumulator,ele,index,array),initialValue)
  //example 1----   finding sum
let arr9=[1,2,3,4,5];
let sum=arr9.reduce((accu,ele)=>{
    return accu=accu+ele
},0);
console.log(sum);   //15

//example 2-----    finding product
let arr10=[1,2,3,4,5];
let product=arr10.reduce((acc,ele)=>{
    return acc=acc*ele
},1)
console.log(product);   //120

//example 3-----    finding average

let arr11=[1,2,3,4,5]
let avg=arr11.reduce((acc,ele)=>{
    return acc=acc+ele
},1);
console.log(avg/arr11.length);  //3.2


//8.sort(compareFn)

//example
let num1=[5,3,2,4,1]
console.log(num1.sort()); //[1, 2, 3, 4, 5]   //wrong procedure

//example
let num2=[5,3,2,20,1]
console.log(num2.sort()); //[1, 2, 20, 3, 5]  //wrong procedure...it will check firt character

//example
let num3=["mani","hii","byee","apple","zebra","yan"]
console.log(num3.sort());   //['apple', 'byee', 'hii', 'mani', 'yan', 'zebra']

//example
let num4=[5,3,2,20,1]
console.log(num4.sort((a,b)=>a-b));  // acending order   [1, 2, 3, 5, 20]
console.log(num4.sort((a,b)=>b-a));//decending order      [20, 5, 3, 2, 1]







