const form= document.getElementById("contactinfo");
emailjs.init("sN2Lwv7pblbB6Oa58");

form.addEventListener("submit", function(event){
event.preventDefault();
const email=document.getElementById("email").value
localStorage.setItem("savedEmail", email)
window.location.href = "success.html";

window.addEventListener("pageshow", function() {
    form.reset();
});

emailjs.sendForm("service_222", "template_bgx746n", form)
        .then(function () {
            window.location.href = "success.html";
        })
        .catch(function (error) {
            alert("Email failed to send! Please try again.");
            console.log("EmailJS Error:", error);
        });
})