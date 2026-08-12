// 9.splice(startIndex,deleteCount,elementsToBeAdded)

// add elements
let arr9=["red","green","yellow"];
console.log(arr9);   //['red', 'green', 'yellow']
arr9.splice(1,0,"orange","grey");
console.log(arr9);   //['red', 'orange', 'grey', 'green', 'yellow']


//delete elements


console.log(arr9.splice(2,2));  //['grey', 'green']
console.log(arr9);  //['red', 'orange', 'yellow']



//replace elements      ( expected output should be = [blue ,black,green,yellow])


console.log(arr9.splice(0,2,"blue","black","green"));//['red', 'orange']
console.log(arr9);  //['blue', 'black', 'green', 'yellow']

//negative indexing

arr9.splice(-1,1)
console.log(arr9);  //['blue', 'black', 'green']


console.log(arr9.splice(-2,0,"purple","violet")); //[]
console.log(arr9);['blue', 'purple', 'violet', 'black', 'green'];