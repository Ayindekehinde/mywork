let cartItems = 
JSON.parse(localStorage.getItem("cart")) || [];


let grouped = {};
cartItems.forEach(item => {
  if (grouped[item.name]) {
    grouped[item.name].quantity += 1;
  } else {
    grouped[item.name] = { price: item.price, quantity: 1 };
  }
});

const cartDiv = document.getElementById("cart");

function renderCart() {
  if (cartItems.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  let html = `<table>
    <tr>
      <th>Product</th>
      <th>Price</th>
      <th>Quantity</th>
      <th>Subtotal</th>
      <th>Action</th>
    </tr>`;

  let total = 0;
  Object.keys(grouped).forEach((name, index) => {
    const item = grouped[name];
    const subtotal = item.price * item.quantity;
    total += subtotal;
    html += `
      <tr>
        <td>${name}</td>
        <td>₦${item.price}</td>
        <td>${item.quantity}</td>
        <td>₦${subtotal}</td>
        <td><button onclick="removeItem('${name}')">Remove</button></td>
      </tr>
    `;
  });

  html += `</table><div class="total">Total: ₦${total}</div>`;
  cartDiv.innerHTML = html;

  document.getElementById("total-price").innerHTML;
}

function removeItem(name) {
 
  cartItems = cartItems.filter(item => item.name !== name);
  localStorage.setItem("cart", JSON.stringify(cartItems));
  location.reload(); 
}


document.getElementById("pay-button").addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  // Save items to pending orders
  let pending = JSON.parse(localStorage.getItem("pendingOrders")) || [];
  pending.push(...cart); // Add all cart items to pending
  localStorage.setItem("pendingOrders", JSON.stringify(pending));

  // Clear the cart
  localStorage.removeItem("cart");

  // Go to success page
  window.location.href = "shoesuccessful.html";
});

const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));

if (selectedProduct) {
  document.getElementById("product-name").textContent = selectedProduct.name;
  document.getElementById("product-image").src = selectedProduct.image;
  document.getElementById("product-price").textContent = "₦" + selectedProduct.price;
}

renderCart();


