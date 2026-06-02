document.addEventListener("DOMContentLoaded", () => {

  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("login-password");

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", () => {
      const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", type);
      
      if (type === "text") {
        togglePassword.style.color = "#24ea78"; 
      } else {
        togglePassword.style.color = ""; 
      }
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault(); 
      
      const username = loginForm.username.value;
      const password = loginForm.password.value;
      
      console.log("მზად არის C# API-სთან დასაკავშირებლად...");
      console.log("Username:", username);
    });
  }

  const reuploadBtn = document.getElementById("reuploadBtn");
  const fileUpload = document.getElementById("fileUpload");

  if (reuploadBtn && fileUpload) {
    reuploadBtn.addEventListener("click", () => {
      fileUpload.click(); 
    });

    fileUpload.addEventListener("change", (e) => {
      if(e.target.files.length > 0) {
        alert("ფაილი არჩეულია: " + e.target.files[0].name + "\nაქ შეგიძლია C#-ს გაუგზავნო სურათი დასამუშავებლად.");
        reuploadBtn.classList.remove("error");
        reuploadBtn.classList.add("success");
      }
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      console.log("მონაცემები მზადაა გასაგზავნად C# ვალიდაციისთვის...");
    });
  }

});