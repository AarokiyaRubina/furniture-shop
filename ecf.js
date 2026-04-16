document.addEventListener("DOMContentLoaded", function(){

  const cartPanel = document.getElementById("cartSidebar");
  const cartButtons = document.querySelectorAll(".nav-cart");
  const closeCart = document.getElementById("wrong");

  // Open cart
  cartButtons.forEach(function(btn){
    btn.addEventListener("click", function(e){
      e.preventDefault();
      cartPanel.style.left = "0";
    });
  });

  // Close cart
  if(closeCart){
    closeCart.addEventListener("click", function(){
      cartPanel.style.left = "-90%";
    });
  }

});


// Right side menu
function openMenu(){
  const menu = document.getElementById("rightMenu");

  if(menu.style.right === "0px"){
    menu.style.right = "-300px";
  }else{
    menu.style.right = "0px";
  }
}

// Close menu
document.getElementById("menuside").onclick = function(){
  document.getElementById("rightMenu").style.right = "-300px";
}





// Add to cart button
const buttons = document.querySelectorAll(".cardadd");

buttons.forEach((btn)=>{

  btn.addEventListener("click", ()=>{

    const card = btn.closest(".card");

    const title = card.querySelector(".tiles").textContent;
    const price = card.querySelector(".price").textContent;
    const image = card.querySelector(".imgall").src;

    addItem(title, price, image);
    updateTotal();
    updateBadge();

    // open cart automatically
    document.getElementById("cartSidebar").style.left="0";

  });

});


// Cart template
function cartTemplate(name,cost,img){

  return `
  <img src="${img}" class="onepic">

  <div class="onepic2">

  <h4>${name}</h4>

  <div class="onerate">
  <p class="price">${cost}</p>
  </div>

  <div class="delect">
  <input type="number" value="1" min="1" class="inbox">
  <i class="fa-solid fa-trash-can remove-item"></i>
  </div>

  </div>
  `;
}


document.querySelector(".place-order").onclick = () => {
  if (confirm("Are you sure you want to place the order? 👍 🎉 ✅")) {
    alert("Order placed successfully 🎉");
  }
};


// Add item
function addItem(name,cost,img){

  const cartArea = document.querySelector(".cart-content");

  const items = document.querySelectorAll(".cart-footer4 h4");

  for(let item of items){
    if(item.textContent === name){
      alert("Product already in cart 🛒");
      return;
    }
  }

  const container = document.createElement("div");
  container.className="cart-footer4";

  container.innerHTML = cartTemplate(name,cost,img);

  cartArea.appendChild(container);


  // Delect product
  const deleteBtn = container.querySelector(".remove-item");

  deleteBtn.addEventListener("click", ()=>{

    if(!confirm("Are you sure to delete this product?❎")) return;

    container.remove();
    updateTotal();
    updateBadge();

  });


  // Quantity
  const qty = container.querySelector(".inbox");

  qty.addEventListener("change", ()=>{

    if(isNaN(qty.value) || qty.value < 1){
      qty.value = 1;
    }

    updateTotal();

  });

}



// Total price
function updateTotal(){

  let total = 0;

  const products = document.querySelectorAll(".cart-footer4");

  products.forEach((product)=>{

    let price = product.querySelector(".price").textContent;

    price = price.replace("₹","").replace(/,/g,"");

    const qty = product.querySelector(".inbox").value;

    total += Number(price) * qty;

  });

  document.querySelector(".tata h3").textContent = "₹" + total;

}



// Cart badge
function updateBadge(){

  const count = document.querySelectorAll(".cart-footer4").length;

  document.querySelectorAll(".cart-badge").forEach((badge)=>{
    badge.textContent = count;
  });

}