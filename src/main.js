import './style.css'



document.addEventListener("DOMContentLoaded",function(){

    
let darkbtn = document.querySelector('.darkbtn');
let lightbtn = document.querySelector('.lightbtn');

    // load the theme
    if(localStorage.theme === "dark"){
        document.documentElement.classList.add("dark");
    darkbtn.classList.add("hidden");
    lightbtn.classList.remove("hidden");
}else{
   document.documentElement.classList.remove("dark");
    darkbtn.classList.remove("hidden");
    lightbtn.classList.add("hidden");
}


darkbtn.addEventListener("click",function(){

   document.documentElement.classList.add("dark"); 
   darkbtn.classList.add("hidden");
   lightbtn.classList.remove("hidden");
   
    // save the theme
    localStorage.theme = "dark";
})
lightbtn.addEventListener("click",function(){
     document.documentElement.classList.remove("dark");
     darkbtn.classList.remove("hidden");
    lightbtn.classList.add("hidden");
// save the theme
    localStorage.theme = "light";
})


//  logic start here
let submit = document.querySelector('#submit');

submit.addEventListener("click",function(){


let tips =  parseFloat(document.querySelector('#tip').value );
let bills = parseFloat(document.querySelector('#bill').value );
let tax =  parseFloat( document.querySelector('#tax').value);
let person = parseInt( document.querySelector('#split').value);


let totaltax = (bills*tax)/100;

let totaltips = (bills*tips)/100;

let totalamount = totaltax + totaltips + bills;

let totalSplit = totalamount /person;

let pnew = document.createElement('p');
let pnew2 = document.createElement('p');
pnew.textContent = `Total amount include tax ${totalamount.toFixed(2)}`;
pnew2.textContent = `Total amount for each person ${totalSplit.toFixed(2)}`;
pnew.className = "text-2xl text-red-500";

let con = document.querySelector('.con');
con.classList.remove("hidden");
con.innerHTML =`

<h3 class = "text-lg text-center font-medium py-2 "> Final amount </h3>

<p> this the total amount of bills for each person:<b>  ${totalSplit.toFixed(2)}</b></p>
<p>this the total amount of bills inluding all tax and tips:<b> ${totalamount.toFixed(2)}</b></p>




`;




})


















})