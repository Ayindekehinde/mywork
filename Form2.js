const form = document.getElementById("myForm");
const email = document.getElementById("email");
const password = document.getElementById("password")
const confirmPassword = document.getElementById("confirmPassword");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

form.addEventListener("submit", (e) =>{
    e.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";

    const emailValue = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailValue === ""){
        emailError.textContent = "email required";
        return;
    }

   if(!emailPattern.test(emailValue)){
    emailError.textContent = "invalid email format";
    return;
   }

  const passwordValue = password.value.trim();
  const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

  if(passwordValue === ""){
    passwordError.textContent = "password required";
    return;
  }
  if(!passwordPattern.test(passwordValue)){
    passwordError.textContent = "Password should be uppercase, lowercase and be at least 8 characters";
    return;
  }

   if(confirmPassword.value.trim() !== passwordValue){
    confirmError.textContent = "password do not match";
    return;
   }

   // ✅ Define formData here
   let formData = new FormData(form);

  fetch("create.php", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    data = data.trim();

    if(data === "exists"){
      emailError.textContent = "Email already registered";
    }
    else if(data === "success"){
      alert("Account created successfully");
      form.reset();
    }
    else{
      emailError.textContent = "something went wrong: " + data;
    }
  })
  .catch(err => {
    console.error("Fetch error:", err);
  });
});

