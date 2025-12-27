const allProducts = [
  { id: 1, name: "Running Shoes", price: 1999, cat: "fashion", rating: 4.6, img: "https://rukminim2.flixcart.com/image/480/580/xif0q/shoe/f/w/i/-original-imagg6rbwzyftwxu.jpeg?q=90" },
  { id: 2, name: "T-Shirt", price: 499, cat: "fashion", rating: 4.3, img: "https://image.hm.com/assets/hm/19/10/19108b8f7717f2afbeb05c645a5fe6640b961445.jpg?imwidth=2160" },
  { id: 3, name: "Smart Watch", price: 2999, cat: "electronics", rating: 4.7, img: "https://temptindia.com/cdn/shop/files/Artboard1_3adff1c4-550f-4c4d-ab5d-674c74b8e68a.png?v=1727173896" },
  { id: 4, name: "Headphones", price: 1499, cat: "electronics", rating: 4.4, img: "https://m.media-amazon.com/images/I/61RahTQtAqL._AC_UF1000,1000_QL80_.jpg" }
];

let products = [...allProducts];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalEl = document.getElementById("total");

function renderProducts() {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    productsDiv.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h4>${p.name}</h4>
        <div class="rating">⭐ ${p.rating}</div>
        <div class="price">₹${p.price}</div>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...allProducts.find(p => p.id === id), qty: 1 });
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach(i => {
    total += i.price * i.qty;
    cartDiv.innerHTML += `
      <div class="cart-item">
        <span>${i.name}</span>
        <div class="qty">
          <button onclick="updateQty(${i.id}, -1)">-</button>
          ${i.qty}
          <button onclick="updateQty(${i.id}, 1)">+</button>
        </div>
      </div>
    `;
  });
  cartCount.innerText = cart.reduce((a, b) => a + b.qty, 0);
  totalEl.innerText = total;
}

function updateQty(id, change) {
  const item = cart.find(i => i.id === id);
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function searchProducts(value) {
  products = allProducts.filter(p =>
    p.name.toLowerCase().includes(value.toLowerCase())
  );
  renderProducts();
}

function filterCategory(cat) {
  products = cat === "all" ? [...allProducts] : allProducts.filter(p => p.cat === cat);
  renderProducts();
}

function sortPrice(type) {
  products.sort((a, b) => type === "low" ? a.price - b.price : b.price - a.price);
  renderProducts();
}

renderProducts();
renderCart();