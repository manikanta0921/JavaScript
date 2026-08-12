// let str5="Think and Answer";
// console.log(str5.slice(10));//Answer
// console.log(str5.slice(5,8));// an
// console.log(str5.slice(1,9));//hink and
// console.log(str5.slice(-4));//swer
// console.log(str5.slice(-10,-2));//and Answ
// console.log(str5.slice(-16,5));//Think 
// console.log(str5.slice(8,2));//""
// console.log(str5.slice(-10,0));//""


//6. subString(start index,end index)

// let str5="Think and Answer";
// console.log(str5.substring(10));//Answer
// console.log(str5.substring(5,8));// an
// console.log(str5.substring(1,9));//hink and
// console.log(str5.substring(-4));//Think and Answer
// console.log(str5.substring(-10,-2));//""
// console.log(str5.substring(-16,5));//Think 
// console.log(str5.substring(8,2));//ink an
// console.log(str5.substring(-10,0));//""

// 7.includes(searchvalue,startIndex)
let str7="PAVAN SIR";
console.log(str7.includes("A"));  //true
console.log(str7.includes("Z")); //false
console.log(str7.includes("A",1)); //true
console.log(str7.includes("A",4)); //false
console.log(str7.includes("VA")); //true
console.log(str7.includes("VA",4)); //false
console.log(str7.includes("SIR")); //true
console.log(str7.includes("SIR",-200));  //true



//8.indexof(searchvalue,startIndex)

let str11="PAVAN SIR";
console.log(str11.indexOf("A"));  //1
console.log(str11.indexOf("Z")); //-1
console.log(str11.indexOf("A",1)); //1
console.log(str11.indexOf("A",4)); //-1
console.log(str11.indexOf("VA")); //2
console.log(str11.indexOf("VA",4)); //-1
console.log(str11.indexOf("SIR")); //6
console.log(str11.indexOf("SIR",-200));  //6


//9.replace(oldString,newString)
 let str8="BIRYANI BIRYANI BIRYANI";
console.log(str8.replace("BIRYANI","SHAWARMA"));// SHAWARMA BIRYANI BIRYANI
console.log(str8.replaceAll("BIRYANI","SHAWARMA"));//SHAWARMA SHAWARMA SHAWARMA


//10. split(separator,limit)

let str10="html css js react";
console.log(str10.split(" ")); //['html','css','js','react']
console.log(str10.split(" ",2)); //['html','css']
console.log(str10.split("_"));//['html','css','js','react']
console.log(str10.split("",7));//['h','t','m','l','','c','s']
