window.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  const productImg = document.getElementById("productImage");
  const productName = document.getElementById("productName");
  const productPrice = document.getElementById("productPrice");
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  const cartCountElement = document.getElementById("cart-count");

  if (product) {
    productImg.src = product.image;
    productName.textContent = product.name;
    productPrice.textContent = `$${product.newPrice}`;
  }

  // Update the cart count from localStorage if needed
  const updateCartCount = () => {
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    if (cartItems.length > 0) {
      cartCountElement.textContent = cartItems.length;
      cartCountElement.style.display = "inline-block";
    } else {
      cartCountElement.style.display = "none";
    }
  };

  updateCartCount();

  addToCartBtn.addEventListener("click", () => {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartItems.push(product);

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    updateCartCount();
  });

  // Modal functionality
  const modal = document.getElementById("img-modal");
  const modalImg = document.getElementById("modal-img");
  const closeBtn = document.querySelector(".close");

  productImg.onclick = () => {
    modal.style.display = "block";
    modalImg.src = product.image;
  };

  closeBtn.onclick = () => {
    modal.style.display = "none";
  };

  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
});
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

function checkEmail() {
  const email = document.getElementById("check-email").value;

  firebase.auth().fetchSignInMethodsForEmail(email)
    .then((methods) => {
      document.getElementById("auth-form").style.display = "block";

      if (methods.length > 0) {
        // Existing user — Login
        document.getElementById("auth-message").innerText = "Welcome back! Please enter your password to login.";
        const btn = document.getElementById("auth-action-button");
        btn.innerText = "Login";
        btn.onclick = function () {
          login(email);
        };
      } else {
        // New user — Register
        document.getElementById("auth-message").innerText = "New user detected. Please enter a password to register.";
        const btn = document.getElementById("auth-action-button");
        btn.innerText = "Register";
        btn.onclick = function () {
          register(email);
        };
      }
    })
    .catch((error) => {
      document.getElementById("auth-message").innerText = error.message;
    });               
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

function register(email) {
  const password = document.getElementById("auth-password").value;
  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Registration successful!");
      closePopup();
    })
    .catch((error) => {
      document.getElementById("auth-message").innerText = error.message;
    });
}

