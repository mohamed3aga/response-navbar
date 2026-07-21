let divContainer = document.getElementsByClassName("div-container");
let inputText = document.getElementById("input-text");
let addButton = document.getElementsByClassName("add-button");
let divUl = document.getElementsByClassName("div-ul");
let ul = document.getElementsByClassName("ul");
let xicon = document.getElementById("xicon");
let bars = document.getElementById("bars");
let span = document.getElementById("xicon");

xicon.addEventListener("click", function () {ul[0].classList.toggle("active");
  
    
    
    span.textContent = span.textContent === "+" ? "×" : "+";
})
