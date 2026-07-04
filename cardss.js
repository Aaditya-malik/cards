let addcard=document.querySelector("#added");
let formout=document.querySelector("#form-modal")
let forms=document.querySelector("#note-form");
addcard.addEventListener("click",function(ent){
   formout.style.display="block";

});
let image=document.querySelector("#image");
 let fullname=document.querySelector("#fullname");
 let hometown=document.querySelector("#hometown");
 let purpose=document.querySelector("#purpose");
 let checkedradios = document.querySelectorAll(
   'input[name="category"]'
);

forms.addEventListener("submit",function(inp){
    inp.preventDefault();
 

console.log("submitted");

let imagevalue = image.value.trim();
let fullnamevalue = fullname.value.trim();
let hometownvalue = hometown.value.trim();
let purposevalue = purpose.value.trim();





if(imagevalue===""){
    alert("enter image");
    return;
}
if(fullnamevalue===""){
    alert("enter fullname");
     return;
}

if(hometownvalue===""){
    alert("enter hometown");
     return;
}

if(purposevalue===""){
    alert("enter purpose");
     return;
}
let selected=false;


checkedradios.forEach(function(cat) {
    if(cat.checked){
        selected=cat.value;
    }
    
});
if(!selected){
    alert("select category");
    return;
}
savetolocal({
   imagevalue,
   fullnamevalue,
   hometownvalue,
   purposevalue,
   selected
}


);
console.log({
   imagevalue,
   fullnamevalue,
   hometownvalue,
   purposevalue,
   selected
});

forms.reset();





});
function savetolocal(tasks){

   let oldtasks = [];

   if(localStorage.getItem("tasks") !== null){

      oldtasks = JSON.parse(
         localStorage.getItem("tasks")
      );

   }

   oldtasks.push(tasks);

   localStorage.setItem(
      "tasks",
      JSON.stringify(oldtasks)
   );
   console.log(oldtasks)

}


let button=document.querySelector(".close-btn")
button.addEventListener("click",function(){
   formout.style.display="none";
});

// let button11=document.querySelector(".create-btn");
 
// button11.addEventListener("click",function(tasks){
//    //sara data local storage p save kdo
  





// });

