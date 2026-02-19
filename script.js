let cartCount = 0;
let cartOpen = false;

function changeImage(image) {
  document.getElementById("main-image").src = image;
}

const cart = document.getElementById("cart");
const cartCountDisplay = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");

document.querySelector(".add").addEventListener("click", () => {
  cartCount++;
  cartCountDisplay.innerText = cartCount;
  cartItems.innerText = cartCount + "x Suco Natural Energy";
});

document.getElementById("cart-icon").addEventListener("click", () => {
  cartOpen = !cartOpen;
  cart.style.right = cartOpen ? "0" : "-300px";
});

const checkoutBtn = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const closeForm = document.getElementById("close-form");
const sendOrder = document.getElementById("send-order");

checkoutBtn.addEventListener("click", () => {
  if (cartCount === 0) {
    alert("Adicione um produto antes de finalizar.");
  } else {
    checkoutForm.style.display = "flex";
  }
});

closeForm.addEventListener("click", () => {
  checkoutForm.style.display = "none";
});

sendOrder.addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const phone = document.getElementById("phone").value;

  if (!name || !address || !phone) {
    alert("Preencha todos os campos.");
    return;
  }

  alert("Pedido enviado com sucesso!");
  checkoutForm.style.display = "none";
});
