
document.addEventListener("DOMContentLoaded",function(){

const toggle=document.getElementById("menu-toggle");
const menu=document.getElementById("menu");

if(toggle){

toggle.onclick=function(){

menu.classList.toggle("active");

}

}

/* SLIDER */

let slides=document.querySelectorAll(".slide");

let index=0;

function showSlide(i){

slides.forEach(s=>s.classList.remove("active"));

if(slides[i]) slides[i].classList.add("active");

}

document.querySelector(".next")?.addEventListener("click",()=>{

index++;

if(index>=slides.length) index=0;

showSlide(index);

});

document.querySelector(".prev")?.addEventListener("click",()=>{

index--;

if(index<0) index=slides.length-1;

showSlide(index);

});

setInterval(()=>{

index++;

if(index>=slides.length) index=0;

showSlide(index);

},5000);

});