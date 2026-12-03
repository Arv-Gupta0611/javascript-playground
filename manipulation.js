// function changeColor() {
//     document.getElementById("div1").style.backgroundColor = "red";
// }

// function changeSize() {
//     let div = document.getElementById("div2");
//     div.style.width = "300px";
//     div.style.height = "250px";
// }
// function handleOver(){
//     document.getElementById("main22").style.color="yellow";
// }
// function handleOver(){
//     let head=document.getElementsByClassName("main2");
//     for(let i=0;i<head.length;i++){
//         head[i].style.color="red"
//     } 
// }
// function handleClick(){
//     document.querySelector("h1").innerHTML="Thanks!"
// }
// function handleOver(){
//     document.querySelector("#no").style.display="none"
// }
// function handleChange(){
//     let inpp=document.getElementById("inp");
//     document.querySelector("p").innerHTML=inpp.value;
// }
// let para=document.querySelector("p");
// function handleDown(){
//     para.innerHTML="Key is Presseddd............"
// }
// function handleUp(){
//     para.innerHTML="Key is Releaseddd..........."
// }
// function handleSubmit(event){
//     event.preventDefault();
//     // let input1=document.getElementById("inp1").value;
//     // let input2=document.getElementById("inp2").value;
    
//     //select div
//     let output=document.getElementById("output");
//     let name=document.getElementById("name").value;
//     let email=document.getElementById("email").value;
//     if(name=""|| email==""){
//         output.innerHTML="All Fields Required";
//         output.style.color="red";
//         return;
//     }
//     else{
//         output.innerHTML="Form Submitted";
//         output.style.color="red";
//         return;
//     }
//     // //add data in div
//     // // output.innerHTML=`<h1>Student Details</h1>
//     // // <h3>${input1}</h3>
//     // // <h3>${input2}</h3>`;


//     //after submitting the form all the input fiels would be empty
//     // document.getElementById("inp1").value="";
//     // document.getElementById("inp2").value="";
// }

// let arr=["item1","item2","item3","item3"];

// arr.map((val) => {
//     let li=document.createElement("li");
//     li.innerHTML=val;
//     let ul=document.getElementById("list");
//     ul.appendChild(li);
//     li.addEventListener("click",()=>{
//         li.style.display="none";
//     })
// })
// let arr=[];
// function handleSubmit(event){
//     event.preventDefault();
//     let task=document.getElementById("task").value;
//     arr.push(task);
//     console.log(arr);
    
// }


// To-Do List

// let arr = [];
// function handleSubmit(event){
//     event.preventDefault();

//     let data = document.getElementById("task").value;
//     arr.push(data);
//     // console.log(arr);

//     let ul = document.getElementById("list");
//     ul.innerHTML = "";
//     arr.map((val) => {
//         let li = document.createElement("li");
//         li.innerHTML = val;
//         ul.appendChild(li);
//         document.getElementById("task").value = "";
//         li.addEventListener("click", ()=> {
//             li.style.display = "none";
//         })
//     })
// }

// try{
//     let a=10;
//     let b=a/c;
//     console.log(b);
// }
// catch(e){
//     console.log("Error Occured");
//     console.log(e);
// }