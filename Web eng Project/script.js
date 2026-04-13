// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
  let item = { name, price };
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Show cart items
function displayCart() {
  let container = document.getElementById("cart-items");
  let total = 0;

  if (!container) return;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="card mb-3 p-3">
        <h5>${item.name}</h5>
        <p>Price: Rs. ${item.price}</p>
        <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: Rs. " + total;
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Load cart on page
displayCart();
