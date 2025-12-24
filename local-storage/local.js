const productContainer = document.getElementById("productContainer");

const cartContainer = document.getElementById("cartContainer");

const total = document.getElementById("total");

for (let i = 1; i < 6; i++) {
  productContainer.innerHTML += `
    
    <div class="bg-gray-400 p-5 space-y-2 rounded-2xl w-[150px] productDiv">
    
    <p class="font-bold productName">Product-${i}</p>
    <p>Price-<span class="productPrice">${i * 120}</span>TK</p>
    <button class="btn">Order Now</button>
    </div>
    
    `;
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart = Array.isArray(cart) ? cart : [];

productContainer.addEventListener("click", (e) => {
  const target = e.target.closest(".btn");
  if (!target) return;

  const productDiv = target.closest(".productDiv");
  const productName = productDiv.querySelector(".productName").innerText;
  const productPrice = productDiv.querySelector(".productPrice").innerText;

  const exist = cart.some((item) => {
    return item.name == productName;
  });
  if (exist) {
    cart.forEach((item) => {
      if (item.name == productName) {
        item.quantity++;
      }
    });
  } else {
    cart.unshift({
      name: productName,
      price: productPrice,
      quantity: 1,
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart(cart);
});
const displayCart = (cart) => {
  let sum = 0;
  cartContainer.innerHTML = "";
  cart.forEach((item) => {
    sum += parseFloat(item.price) * item.quantity;
    cartContainer.innerHTML += `
    
    <div class="bg-teal-600 rounded-2xl p-5 flex justify-between items-center cartCard">
    <p class="cartPName">${item.name}</p>
    <p class="font-semibold">${item.price} Tk</p>
    <p class="bg-[#febf00] rounded-full w-[30px] h-[30px] font-bold flex justify-center items-center">${item.quantity}</p>
    <p class="reduceBtn cursor-pointer text-red-300 font-bold">Reduce</p>
    
    
    </div>
   
    
    `;
  });
  total.innerText = sum;
};

cartContainer.addEventListener("click", (e) => {
  const reduceBtn = e.target.closest(".reduceBtn");
  if (!reduceBtn) return;

  const cartContainer = reduceBtn.closest(".cartCard");

  const cartPName = cartContainer.querySelector(".cartPName").innerText;

  const productClicked = cart.find((item) => {
    return item.name == cartPName;
  });
  if (productClicked.quantity > 1) {
    productClicked.quantity--;
  } else {
    const filterCart = cart.filter((item) => {
      return item.name != cartPName;
    });
    cart = [...filterCart];
  }

  displayCart(cart);
});
displayCart(cart);
