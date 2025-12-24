const foodContainer = document.getElementById("foodContainer");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart = Array.isArray(cart) ? cart : [];
const tax = document.getElementById("tax");
const afterTax = document.getElementById("afterTax");
const totalEl = document.getElementById("total");
let percent = 0.05;
const loadFoods = async () => {
  try {
    const res = await fetch(
      " https://taxi-kitchen-api.vercel.app/api/v1/foods/random"
    );
    const data = await res.json();
    // console.log(data.foods);
    displayFoods(data.foods);
  } catch (error) {
    console.log(error);
  }
};

const displayFoods = (foods) => {
  foodContainer.innerHTML = "";
  foods.forEach((item) => {
    foodContainer.innerHTML += `
  
  <div id="${item.id}" class="bg-[#febf00] p-4 rounded-2xl flex justify-center items-center flex-col gap-3 card">
  <p class="text-xl font-bold foodTitle">${item.title}</p>
  <img class="w-[300px] h-[300px] object-cover rounded-md" src="${item.foodImg}"/>
  <div class="flex justify-around items-center w-full px-4 my-2"><p class="bg-green-500 py-1 px-2 rounded-3xl">${item.category}</p><p class="bg-blue-500 py-1 px-2 rounded-3xl text-white foodPrice">${item.price} Tk</p></div>
  <p class="btn orderNow cursor-pointer">Order Now</p>
  </div>
  
  
  `;
  });
};

foodContainer.addEventListener("click", (e) => {
  const orderNowBtn = e.target.closest(".orderNow");
  if (!orderNowBtn) return;

  const foodCard = orderNowBtn.closest(".card");
  const foodName = foodCard.querySelector(".foodTitle").innerText;
  const foodPrice = foodCard.querySelector(".foodPrice").innerText;

  const exist = cart.some((item) => {
    return item.name == foodName;
  });

  if (exist) {
    cart.forEach((item) => {
      if (item.name == foodName) {
        item.quantity++;
      }
    });
  } else {
    cart.unshift({
      name: foodName,
      price: foodPrice,
      quantity: 1,
    });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart(cart);
});

const displayCart = (cart) => {
  cartContainer.innerHTML = "";
  let totalPrice = 0;

  let totalTax = 0;
  let netPrice = 0;

  cart.forEach((item) => {
    totalPrice += parseInt(item.price) * item.quantity;
    totalTax = (totalPrice * percent).toFixed(2);

    netPrice = totalPrice + parseFloat(totalTax);
    cartContainer.innerHTML += `
  
  <div class="bg-gray-400 rounded-lg p-4 space-x-3 cart"> 
  <div class="flex justify-between items-center"><p class="cartFoodName">${item.name}</p>
  <p class="font-bold text-[#febf00]">${item.price}</p></div>

<div class="flex justify-between items-center mt-1"><p>${item.quantity}</p>
<p class="py-1 px-2 bg-red-500 rounded-md font-semibold text-white deleteBtn cursor-pointer">Delete</p>

</div>
  </div>
  
  `;
  });
  totalEl.innerText = totalPrice;
  tax.innerText = totalTax;
  afterTax.innerText = netPrice;
};

document.getElementById("cartContainer").addEventListener("click", (e) => {
  const target = e.target.closest(".deleteBtn");

  const cartCard = target.closest(".cart");

  const foodName = cartCard.querySelector(".cartFoodName").innerText;

  const product = cart.find((item) => {
    return item.name == foodName;
  });
  if (product.quantity > 1) {
    product.quantity--;
  } else {
    let filtered = cart.filter((item) => {
      return item.name != foodName;
    });

    cart = [...filtered];
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart(cart);
});
displayCart(cart);
loadFoods();
