// Asynchronus JS
// Callbacks - 
// // function test(){
// //     console.log(2222)
// //     setTimeout(()=>{
// //     console.log("Hello");
// //     setTimeout(()=>{
// //         console.log(1);
// //     })
// // });
// // }
// // test()
// // console.log("Hii");

// let a=0;
// let res=setInterval(()=>{
//     a=a+1
//     console.log(a);
//     if (a==10){
//         clearInterval(res);
//     }
// },1000);


// Promises --> 
// state -> resolve,reject,pending

// let a=0;
// let promise = new Promise((resolve,reject)=> {
//     // if(a!=0){
//     //     resolve("Resolved!");
//     // }
//     if(a==0){
//         reject("Rejected!!!!!!")
//     }
// })
// promise .catch((data)=>{
//     console.log(data);
// })
// console.log(promise)
// function fetchData(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res("Data Received!");
//         },3000)
//     })
// }
// async function displayData(){
//     console.log("Fetching Data....");
//     let result= await fetchData();
//     console.log(result)
//     console.log("Task Completed!")
// }
// displayData()

// async function fetchData(){
// let response = await fetch("https://jsonplaceholder.typicode.com/users");
// let result = await response.json();
// console.log(result);
// }
// fetchData();

// "use strict"
// let y=20;
// console.log(y);

//type coercion
// console.log("10"-20)
