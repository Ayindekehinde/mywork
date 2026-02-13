
var firebaseConfig = {
  apiKey: "AIzaSyDS4IJKMxV2dt4VClabK8YV1qHluHevNJ8",
  authDomain: "kene-efc20.firebaseapp.com",
  projectId: "kene-efc20",
  storageBucket: "kene-efc20.firebasestorage.app",
  messagingSenderId: "876666480419",
  appId: "1:876666480419:web:cd56e03f0224b321a38e96",
  measurementId: "G-7N18MHRJGJ"
};

firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();
const auth = firebase.auth();


db.collection("products").get().then((querySnapshot) => {
  const allProducts = [];
  querySnapshot.forEach((doc) => {
    allProducts.push(doc.data());
  });

  const products = allProducts.slice(0, 6);
  const secondProducts = allProducts.slice(6, 12);
  const thirdProducts = allProducts.slice(12, 18);
  const fourProducts = allProducts.slice(18, 24);

  renderProducts(containerOne, products);
  renderProducts(containerTwo, secondProducts);
  renderProducts(containerThird, thirdProducts);
  renderProducts(containerFour, fourProducts);
}).catch((error) => {
  console.error("Error fetching products:", error);
});
 


 const containerOne = document.querySelector("#container-one");
const containerTwo = document.querySelector("#container-two");
const containerThird = document.querySelector("#container-third");
const containerFour = document.querySelector("#container-four");

function renderProducts(container, products) {
  container.innerHTML = ""; // clear before adding
  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.src = product.image;
    img.classList.add("product-img");
    img.addEventListener("click", () => {
      localStorage.setItem("selectedProduct", JSON.stringify(product));
      window.location.href = "product-detail.html";
    });

    const name = document.createElement("h2");
    name.textContent = product.name;
    name.classList.add("product-name")
   
const priceWrapper = document.createElement("div");
priceWrapper.classList.add("price-wrapper");

const oldPrice = document.createElement("span");
oldPrice.textContent = `$${product.oldPrice}`;
oldPrice.classList.add("old-price");

const newPrice = document.createElement("span");
newPrice.textContent = `$${product.newPrice}`;
newPrice.classList.add("new-price");

priceWrapper.appendChild(oldPrice);
priceWrapper.appendChild(newPrice);
  

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(priceWrapper);
    container.appendChild(card);
  });
}



// Get cart count from localStorage or default to 0
let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
const cartBadge = document.getElementById("cart-count");

function updateCartCount() {
  if (cartCount > 0) {
    cartBadge.textContent = cartCount;
    cartBadge.style.display = "inline";
  } else {
    cartBadge.style.display = "none";
  }
}

// Call once on page load
updateCartCount();

// Add to Cart button logic (put inside your product card loop or function)
function addToCart(product) {
  cartCount++;
  localStorage.setItem("cartCount", cartCount);
  updateCartCount();

  // You can also save product info to localStorage for cart page
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  cartItems.push(product);
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}
window.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");

  // Get cart from localStorage or use empty array
  const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  if (cartItems.length > 0) {
    cartCount.textContent = cartItems.length;
    cartCount.style.display = "inline-block";
  } else {
    cartCount.style.display = "none";
  }
});
 const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");
const img3 = document.getElementById("img3");

function showBannerImages() {
  // Step 1: Show first image
  img1.style.opacity = "1";

  setTimeout(() => {
    // Step 2: Show second image
    img2.style.opacity = "1";
  }, 1000);

  setTimeout(() => {
    // Step 3: Show third image
    img3.style.opacity = "1";
  }, 2000);

  setTimeout(() => {
    // Step 4: Hide all together
    img1.style.opacity = "0";
    img2.style.opacity = "0";
    img3.style.opacity = "0";
  }, 4000);

  setTimeout(() => {
    // Repeat the cycle
    showBannerImages();
  }, 5000);
}

showBannerImages();

function showAuthPopup() {
  document.getElementById("auth-popup").style.display = "block";
  document.getElementById("auth-form").style.display = "none";
  document.getElementById("check-email").value = "";
  document.getElementById("auth-password").value = "";
  document.getElementById("auth-message").innerText = "";
}

function closePopup() {
  document.getElementById("auth-popup").style.display = "none";
}

function login(email) {
  const password = document.getElementById("auth-password").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("Login successful!");
      closePopup();
    })
    .catch((error) => {
      document.getElementById("auth-message").innerText = error.message;
    });
}
function handleEmailContinue(event) {
  event.preventDefault();

  const emailInput = document.getElementById("user-email");
  const email = emailInput.value.trim();

  if (!email) {
    alert("Please enter your email.");
    return;
  }

  // 🔁 Always reset visibility
  document.getElementById("signinForm").style.display = "none";
  document.getElementById("signupForm").style.display = "none";

  firebase.auth().fetchSignInMethodsForEmail(email)
    .then((methods) => {
      const emailUsed = methods.includes("password");

      // Hide email input section
      document.getElementById("emailInputSection").style.display = "none";

      if (emailUsed) {
        // Show sign-in form
        document.getElementById("signinForm").style.display = "block";
        document.getElementById("signinEmail").value = email;
      } else {
        // Show sign-up form
        document.getElementById("signupForm").style.display = "block";
        document.getElementById("signupEmail").value = email;
      }

      // Hide other optional decorations
      const orLine = document.querySelector(".or-line");
      const authIcons = document.querySelector(".auth-icons");
      if (orLine) orLine.style.display = "none";
      if (authIcons) authIcons.style.display = "none";
    })
    .catch((error) => {
      console.error("Firebase error:", error);
      alert("Error checking email. Please try again.");
    });
}


  function handleSignIn() {
  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      if (!user.emailVerified) {
        alert("Please verify your email before signing in.");
        return;
      }

      // Show "Hello, KEN"
      showGreeting(email);

      // Close auth popup
      toggleAuthPopup();

      // Save login
      localStorage.setItem("loggedIn", email);
    })
    .catch((error) => {
      document.getElementById("signinError").innerText = "Incorrect email or password.";
    });
}

  function handleSignup() {
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;

  if (!email || !password) {
    alert("Please fill all fields.");
    return;
  }

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // Show greeting like "Hello, KEN"
      showGreeting(email);

      // Hide auth popup
      toggleAuthPopup();

      // Save email to localStorage
      localStorage.setItem("loggedIn", email);

      // Send email verification
      return user.sendEmailVerification().then(() => {
        document.getElementById("signupForm").style.display = "none";
        document.getElementById("verifyPage").style.display = "block";
        document.getElementById("verifyEmailText").textContent = email;
      });
    })
    .catch((error) => {
      alert("Signup failed: " + error.message);
    });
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
    document.getElementById("signinPassword").value = "";
  }

  function switchToSignUp() {
    document.getElementById("signinForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
    document.getElementById("signupPassword").value = "";
    document.getElementById("confirmPassword").value = "";
  }

  function submitCode() {
    alert("Please verify your email from your inbox.");
  }
  function toggleAuthPopup() {
  const popup = document.getElementById("auth-popup");
  const overlay = document.getElementById("auth-overlay");

  const isVisible = popup.style.display === "block";
  popup.style.display = isVisible ? "none" : "block";
  overlay.style.display = isVisible ? "none" : "block";
}
function goBack() {
  // Hide signin and signup forms
  document.getElementById("signinForm").style.display = "none";
  document.getElementById("signupForm").style.display = "none";

  // Show the email input section again
  document.getElementById("emailInputSection").style.display = "block";

  // Optional: also show the other elements if you hid them earlier
  const orLine = document.querySelector(".or-line");
  const authIcons = document.querySelector(".auth-icons");
  if (orLine) orLine.style.display = "block";
  if (authIcons) authIcons.style.display = "block";
}
function checkPasswordStrength() {
  const password = document.getElementById("signupPassword").value;
  const strengthBar = document.getElementById("strengthBar");
  const qualityText = document.getElementById("passwordQualityText");

  let strength = 0;

  if (password.length >= 6) strength += 1;
  if (/[A-Z]/.test(password)) strength += 1;
  if (/[0-9]/.test(password)) strength += 1;
  if (/[^A-Za-z0-9]/.test(password)) strength += 1;

  switch (strength) {
    case 0:
      strengthBar.style.width = "0%";
      strengthBar.style.background = "red";
      break;
    case 1:
      strengthBar.style.width = "25%";
      strengthBar.style.background = "red";
      qualityText.innerText = "password quality: weak";
      break;
    case 2:
      strengthBar.style.width = "50%";
      strengthBar.style.background = "orange";
      qualityText.innerText = "password quality: Fair";
      break;
    case 3:
      strengthBar.style.width = "75%";
      strengthBar.style.background = "blue";
      qualityText.innerText = "password quality: Good";
      break;
    case 4:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "green";
      qualityText.innerText = "password quality: Strong";
      break;
  }
}

function showGreeting(email) {
  const name = email.split("@")[0]; // "ken" from "ken@gmail.com"
  const greeting = document.getElementById("greeting");
  const accountBtn = document.getElementById("accountBtn");

  if (greeting) {
    greeting.innerText = `Hello, ${name.toUpperCase()}`;
    greeting.style.display = "block";
  }

  if (accountBtn) {
    accountBtn.style.display = "none";
  }
}

window.onload = function () {
  const loggedInEmail = localStorage.getItem("loggedIn");
  if (loggedInEmail) {
    showGreeting(loggedInEmail);
  }
};