
let button = document.querySelector(".login-btn")
let confirm = document.querySelector(".confirm")
let label = document.querySelector(".checkbox")

let correctEmail =localStorage.getItem("savedEmail")
let correctPassword =localStorage.getItem("savedPassword")
let savedName =localStorage.getItem("savedName")

button.addEventListener("click", function(e){
    e.preventDefault();

let email = document.querySelector(".email").value;
let password = document.querySelector(".password").value;

if(!confirm.checked){
    alert("Please tick the confirm checkbox first!");
    return;
}
if(email === correctEmail && password === correctPassword){
        alert("Hi " + savedName + ", Logged in successful!")
        window.location.href="c:/Users/Dell/Desktop/upaTech/index.htm";
       
    }else{
       document.querySelector(".error").textContent="Invalid login details!"; 
}

})
confirm.addEventListener("click", function(){
label.style.color="green";
})



