let cart = [];

const storeProducts = {
  headphones: [
    {name:"Wireless Headphones",price:2500,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"},
    {name:"Black Headphones",price:3500,image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400"}
  ],
  watches: [
    {name:"Smart Watch",price:5000,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"},
    {name:"Classic Watch",price:4000,image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400"}
  ],
  mobile: [
    {name:"Phone Cover",price:500,image:"https://images.unsplash.com/photo-1601593346740-925612772716?w=400"},
    {name:"Mobile Charger",price:1200,image:"https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400"}
  ],
  gaming: [
    {name:"Gaming Controller",price:3500,image:"https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400"},
    {name:"Gaming Headset",price:4500,image:"https://images.unsplash.com/photo-1599669454699-248893623440?w=400"}
  ],
  laptop: [
    {name:"Wireless Mouse",price:1500,image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"},
    {name:"Laptop Bag",price:2000,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"}
  ],
  speakers: [
    {name:"Bluetooth Speaker",price:3000,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"},
    {name:"Portable Speaker",price:2500,image:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400"}
  ]
};

const categoryNames = {
  headphones:"Headphones",
  watches:"Watches",
  mobile:"Mobile Accessories",
  gaming:"Gaming Accessories",
  laptop:"Laptop Accessories",
  speakers:"Speakers"
};

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.style.display = "none";
  });

  document.getElementById(id).style.display = "block";

  if(id === "cart") displayCart();
  if(id === "checkout") displaySummary();
  if(id === "products") showAllProducts();

  window.scrollTo(0,0);
}

function showAllProducts() {
  const container = document.getElementById("category-products");
  container.innerHTML = "";

  document.getElementById("category-title").textContent = "All Products";

  for(const category in storeProducts) {
    storeProducts[category].forEach((product,index) => {
      container.innerHTML += `
        <div class="product">
          <img src="${product.image}" alt="${product.name}">
          <h3 onclick="openProduct('${category}',${index})">${product.name}</h3>
          <p>Rs. ${product.price.toLocaleString()}</p>
          <button onclick="addToCart('${category}',${index})">Add to Cart 🛒</button>
        </div>
      `;
    });
  }
}

function showCategory(category) {
  showPage("products");

  document.getElementById("category-title").textContent = categoryNames[category];

  const container = document.getElementById("category-products");
  container.innerHTML = "";

  storeProducts[category].forEach((product,index) => {
    container.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3 onclick="openProduct('${category}',${index})">${product.name}</h3>
        <p>Rs. ${product.price.toLocaleString()}</p>
        <button onclick="addToCart('${category}',${index})">Add to Cart 🛒</button>
      </div>
    `;
  });
}

function openProduct(category,index) {
  const product = storeProducts[category][index];

  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent =
    "Rs. " + product.price.toLocaleString();

  document.getElementById("detail-description").textContent =
    "Discover this amazing " + product.name + ". A great choice for everyday use.";

  document.getElementById("detail-add-button").onclick = () => {
    addToCart(category,index);
  };

  showPage("details");
}

function searchProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const container = document.getElementById("category-products");

  container.innerHTML = "";
  let found = 0;

  for(const category in storeProducts) {
    storeProducts[category].forEach((product,index) => {
      if(product.name.toLowerCase().includes(query) && query !== "") {
        container.innerHTML += `
          <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3 onclick="openProduct('${category}',${index})">${product.name}</h3>
            <p>Rs. ${product.price.toLocaleString()}</p>
            <button onclick="addToCart('${category}',${index})">Add to Cart 🛒</button>
          </div>
        `;
        found++;
      }
    });
  }

  document.getElementById("category-title").textContent = "Search Results";
  showPage("products");

  if(found === 0) {
    container.innerHTML = "<h3>No products found!</h3>";
  }
}

function addToCart(category,index) {
  const product = storeProducts[category][index];
  const existing = cart.find(item => item.name === product.name);

  if(existing) existing.quantity++;
  else cart.push({...product,quantity:1});

  updateCount();
  alert(product.name + " added to cart!");
}

function updateCount() {
  document.getElementById("count").textContent =
    cart.reduce((sum,item) => sum + item.quantity,0);
}

function displayCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  let total = 0;

  if(cart.length === 0) {
    container.innerHTML = "<h3>Your cart is empty!</h3>";
  }

  cart.forEach((item,index) => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div class="cart-details">
          <h3>${item.name}</h3>
          <p class="cart-price">Rs. ${item.price.toLocaleString()}</p>
          <p>Quantity: ${item.quantity}</p>

          <div class="cart-controls">
            <button onclick="changeQuantity(${index},-1)">−</button>
            <button onclick="changeQuantity(${index},1)">+</button>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("total").textContent =
    "Total: Rs. " + total.toLocaleString();
}

function changeQuantity(index,amount) {
  cart[index].quantity += amount;

  if(cart[index].quantity <= 0) cart.splice(index,1);

  updateCount();
  displayCart();
}

function removeItem(index) {
  cart.splice(index,1);
  updateCount();
  displayCart();
}

function displaySummary() {
  let total = 0;

  cart.forEach(item => total += item.price * item.quantity);

  document.getElementById("order-summary").innerHTML = `
    <h3>Products: ${cart.reduce((s,i) => s+i.quantity,0)}</h3>
    <h2>Total: Rs. ${total.toLocaleString()}</h2>
  `;
}

function placeOrder() {
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if(cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if(!name || !phone || !address) {
    alert("Please fill all details!");
    return;
  }

  alert("Thank you " + name + "! Your demo order is ready.");

  cart = [];
  updateCount();
  showPage("home");
}

showPage("home");
updateCount();