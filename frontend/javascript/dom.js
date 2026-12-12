const heading=document.getElementById("heading");

heading.innerText="Welcome to JavaScript"

const messages=document.getElementsByClassName("messages")[0]
// const messages=document.querySelector(".messages")
messages.style.color="red";
messages.style.backgroundColor="yellow";
messages.style.fontSize="2rem";

const button=document.querySelector("#btn")
button.addEventListener("click",function(){
    heading.textContent="Button clicked!";
})