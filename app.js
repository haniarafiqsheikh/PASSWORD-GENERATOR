
let chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function generatepassword() {
     let length = document.getElementById("length").value;
     if (length <= 0) {
          alert("please enter valid number");
          return;
     }
     let password = '';
     for (let i = 0; i < length; i++) {
          let passwrd = Math.floor(Math.random() * chars.length);
          password += chars[passwrd];
     }
     document.getElementById("password").textContent = password;

     document.getElementById("strength");
     if (length < 6) {
          strength.textContent = 'strenght : weak';
     }
     else if (length < 10) {
          strength.textContent = 'strength : medium';

     }
     else {
          strength.textContent = 'strength : strong';
     }
}
function copied() {
     let  copytext=document.getElementById("password").textContent;
     navigator.clipboard.writeText(copytext);
     alert("password copied to clipboard");
}








