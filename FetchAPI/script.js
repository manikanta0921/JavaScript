//EXAMPLE-1

async function fetchdata1(){
  try{
    let response=await fetch("https://dummyjson.com/recipes");
  let {recipes}=await response.json();
  let tbody=document.getElementById("table1");
  recipes.forEach(item => {
    tbody.innerHTML+=
    <tr>
    <td>${item.id}</td>
    <td>${item.name}</td>
    <td>${item.cuisine}</td>
    <td>${item.ingredients}</td>
    <td>${item.instuctions}</td>
    <td>img src=${item.image} alt=${item.name} height=200 width=200</td>
    </tr>
  })
}
  catch(error)
  {
    console.error("Error fetching data:", error);
  }
  finally{
    console.log("Fetch operation completed.");
  }
}
fetchdata1();

//EXAMPLE-2

// async function fetchdata2(){
//   try{let response=await fetch("https://dummyjson.com/products");
//   let {products}=await response.json();
//   console.log(products);
// }
//   catch(error){
//     console.error("Error fetching data:", error);
//   }
//   finally{
//     console.log("Fetch operation completed.");
//   }
// }
// fetchdata2();


//EXAMPLE-3

// async function fetchdata3(){
//   try{let response=await fetch("https://fakestoreapi.com/products");
//   let products=await response.json();
//   console.log(products);
// }
//   catch(error){
//     console.error("Error fetching data:", error);
//   }
//   finally{
//     console.log("Fetch operation completed.");
//   }
// }
// fetchdata3();


//EXAMPLE-4

// async function fetchdata4(){
//     try{
//     let response=await fetch("https://dog.ceo/api/breeds/image/random");
//     let dog=await response.json();
//     console.log(dog);}
//     catch(error){
//       console.error("Error fetching data:", error);
//     }
//     finally{
//       console.log("Fetch operation completed.");
//     }

// }
// fetchdata4();


//EXAMPLE-5        USING ARROW FUNCTION
// let fetchData3 = async () => {
//   try {
//     let response = await fetch("https://fakestoreapi.com/products");
//     let products = await response.json();
//     console.log(products);
//   } 
//   catch (error) 
//   {
//     console.error("Error fetching data:", error);
//   } finally 
//   {
//     console.log("Fetch operation completed.");
//   }
// };

// fetchData3();

