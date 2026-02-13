function openModal(src){
    document.getElementById("modal").style.display="block";
    document.getElementById("modal-img").src=src;

}
function closeModal(){
    document.getElementById("modal").style.display="none";
}
window.onclick = function(event){
    var modal = document.getElementById("modal");
    if (event.target === modal){
        modal.style.display = "none";
    }
}
const container = document.getElementById('container');

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';

  const img = document.createElement('img');
  img.src = product.image;
  img.className = 'product-img';
  img.addEventListener('click', () => {
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = 'shoepayment.html';
  });

  const name = document.createElement('h2');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.textContent = '₦' + product.price.toLocaleString();

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(price);
  container.appendChild(card);
});

// Handle Add to Cart button
function addToCart() {
  alert("Added to cart!");
  // Optional: store to localStorage cart array if you have a cart system
}const addToCartBtn = document.getElementById("add-to-cart-btn");
const cartCountElement = document.getElementById("cart-count");
let cartCount = 0;

addToCartBtn.addEventListener("click", () => {
  cartCount++;
  cartCountElement.textContent = cartCount;
  cartCountElement.style.display = "inline-block";
});
function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.textContent = cartItems.length;
    cartCountEl.style.display = cartItems.length > 0 ? "inline-block" : "none";
  }
}


function toggleAuthPopup() {
  const popup = document.getElementById("auth-popup");
  const overlay = document.getElementById("auth-overlay");

  const isVisible = popup.style.display === "block";
  popup.style.display = isVisible ? "none" : "block";
  overlay.style.display = isVisible ? "none" : "block";
}

document.getElementById("account-button").addEventListener("click", toggleAuthPopup);



function handleEmailContinue(event) {
  event.preventDefault();
  const emailInput = document.getElementById("user-email");
  const email = emailInput.value.trim();

  if (!email) {
    alert("Please enter your email.");
    return;
  }

  firebase.auth().fetchSignInMethodsForEmail(email)
    .then((methods) => {
      document.getElementById("emailInputSection").style.display = "none";

      if (methods.length > 0) {
        // Existing account
        document.getElementById("signinForm").style.display = "block";
        document.getElementById("signinEmail").value = email;
      } else {
        // New account
        document.getElementById("signupForm").style.display = "block";
        document.getElementById("signupEmail").value = email;
      }

      // Hide icons if needed
      const orLine = document.querySelector(".or-line");
      const authIcons = document.querySelector(".auth-icons");
      if (orLine) orLine.style.display = "none";
      if (authIcons) authIcons.style.display = "none";
    })
    .catch((error) => {
      console.error(error);
      alert("Error checking email. Try again.");
    });
}
function handleSignin(){
  const email = document.getElementById("signinEmail").value.trim();
    const password = document.getElementById("signinPassword").value;
    if (!email || !password){
      alert("please enter both email and password.");
      return;
    }
}
function handleSignup() {
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (!email || !password) {
    alert("Please fill all fields."); 
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  createAccount(email, password);
}

function createAccount(email, password) {

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      return user.sendEmailVerification().then(() => {
        document.getElementById("signupForm").style.display = "none";
        document.getElementById("verifyPage").style.display = "block";
        document.getElementById("verifyEmailText").textContent = user.email;
      });
    })
    .catch((error) => {
      console.error(error);
      alert(error.message);
    });
}

function switchToSignIn() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("signinForm").style.display = "block";
}

function switchToSignUp() {
  document.getElementById("signinForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
}

function toggleAuthPopup() {
  const popup = document.getElementById("auth-popup");
  const overlay = document.getElementById("auth-overlay");

  const isVisible = popup.style.display === "block";
  popup.style.display = isVisible ? "none" : "block";
  overlay.style.display = isVisible ? "none" : "block";
}