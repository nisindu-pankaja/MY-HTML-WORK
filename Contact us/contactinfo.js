const form= document.getElementById("contactinfo");
form.addEventListener("submit", function(event){
event.preventDefault();
const email=document.getElementById("email").value
localStorage.setItem("savedEmail", email)
window.location.href = "success.html";

window.addEventListener("pageshow", function() {
    form.reset();
});

})