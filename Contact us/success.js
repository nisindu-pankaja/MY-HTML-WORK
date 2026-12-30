const userEmail= document.getElementById("userEmail");
const savedEmail= localStorage.getItem("savedEmail");

if(savedEmail){
    userEmail.textContent = savedEmail;
    localStorage.removeItem("savedEmail");
} else{
    window.location.href="contactinfo.html";
}
