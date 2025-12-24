const cardContainer = document.getElementById("cardContainer");
const cartContainer = document.getElementById("cartContainer");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart = Array.isArray(cart) ? cart : [];

cardContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".product");
  if (!card) return;

  const productName = card.querySelector(".productName").innerText;
  const productPrice = parseFloat(
    card.querySelector(".productPrice").innerText
  );

  console.log(productName, productPrice);

  const exist = cart.find((item) => {
    return item.name == productName;
  });
  if (exist) {
    exist.quantity++;
  } else {
    cart.push({
      name: productName,
      price: productPrice,
      quantity: 1,
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart(cart);
});
const displayCart = (cart) => {
  cartContainer.innerHTML = "";
  cart.forEach((element) => {
    cartContainer.innerHTML += `
  <div class="flex justify-between items-center p-5 rounded-2xl bg-sky-300 mt-5">
  <p>${element.name}</p>
  <p>${element.price}</p>
  <p>${element.quantity}</p>
  <p>Delete</p>

  </div>

  `;
  });
};
displayCart(cart);
