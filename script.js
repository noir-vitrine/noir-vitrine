const products = [
  {id:1,name:"Vaso Sculpt",category:"Vasos",price:289,image:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Vaso Alba",category:"Vasos",price:249,image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Vaso Canoa",category:"Vasos",price:319,image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Vaso Nero",category:"Vasos",price:389,image:"https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Vaso Argila",category:"Vasos",price:199,image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Vaso Curve",category:"Vasos",price:459,image:"https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=85"},
  {id:7,name:"Vaso Luma",category:"Vasos",price:279,image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=85"},
  {id:8,name:"Vaso Duo",category:"Vasos",price:529,image:"https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=85"},
  {id:9,name:"Luminária Arc",category:"Essenciais",price:649,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
  {id:10,name:"Relógio Linha",category:"Acessórios",price:429,image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=85"},
  {id:11,name:"Cadeira Curve",category:"Essenciais",price:1290,image:"https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=800&q=85"},
  {id:12,name:"Conjunto Cerâmica",category:"Decoração",price:349,image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=85"},
  {id:13,name:"Óculos Forma",category:"Acessórios",price:379,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85"},
  {id:14,name:"Cachepot Terra",category:"Decoração",price:219,image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=85"},
  {id:15,name:"Bolsa Frame",category:"Acessórios",price:579,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"},
  {id:16,name:"Manta Nômade",category:"Essenciais",price:459,image:"https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=800&q=85"},
  {id:17,name:"Prato Ritual",category:"Decoração",price:189,image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85"},
  {id:18,name:"Velas Solo",category:"Essenciais",price:129,image:"https://images.unsplash.com/photo-1603006905393-c4d6d0e1a8b9?auto=format&fit=crop&w=800&q=85"},
  {id:19,name:"Bandeja Stone",category:"Decoração",price:239,image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85"},
  {id:20,name:"Colar Eclipse",category:"Acessórios",price:329,image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85"},
  {id:21,name:"Mesa Baixa Frame",category:"Essenciais",price:1890,image:"https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=800&q=85"},
  {id:22,name:"Abajur Moon",category:"Essenciais",price:549,image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=85"},
  {id:23,name:"Escultura Forma",category:"Decoração",price:699,image:"https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=800&q=85"},
  {id:24,name:"Cesto Trama",category:"Decoração",price:329,image:"https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=800&q=85"}
];

const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutModal = document.getElementById("checkoutModal");
let cart = [];

const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

function renderProducts(category="Todos") {
  const visible = category === "Todos" ? products : products.filter(product => product.category === category);
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="quick-add" data-id="${product.id}" aria-label="Adicionar ${product.name} ao carrinho">+</button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.category}</p></div>
        <span class="product-price">${money(product.price)}</span>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const quantity = cart.reduce((sum,item) => sum + item.quantity,0);
  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  cartCount.textContent = quantity;
  cartSubtotal.textContent = money(subtotal);
  document.getElementById("checkoutButton").disabled = cart.length === 0;
  if (!cart.length) {
    cartItems.innerHTML = '<div class="cart-empty"><p>Seu carrinho está vazio.</p></div>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <span class="cart-item-price">${money(item.price)}</span>
        <div class="quantity">
          <button data-action="decrease" data-id="${item.id}" aria-label="Diminuir quantidade">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${item.id}" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <button class="remove-item" data-action="remove" data-id="${item.id}" aria-label="Remover ${item.name}">×</button>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");
  overlay.classList.add("visible");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");
  overlay.classList.remove("visible");
  document.body.style.overflow = "";
}
function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"),1800);
}

grid.addEventListener("click",event => {
  const button = event.target.closest(".quick-add");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.id));
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({...product,quantity:1});
  renderCart();
  showToast();
});

document.getElementById("filters").addEventListener("click",event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click",() => {
    const category = link.dataset.categoryLink;
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active",item.dataset.category === category));
    renderProducts(category);
  });
});

cartItems.addEventListener("click",event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const item = cart.find(product => product.id === id);
  if (!item) return;
  if (button.dataset.action === "increase") item.quantity += 1;
  if (button.dataset.action === "decrease") item.quantity -= 1;
  if (button.dataset.action === "remove" || item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  renderCart();
});

document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("menuButton").addEventListener("click",() => document.getElementById("nav").classList.toggle("open"));
document.getElementById("checkoutButton").addEventListener("click",() => {
  closeCart();
  checkoutModal.showModal();
});
document.getElementById("closeModal").addEventListener("click",() => checkoutModal.close());
document.getElementById("checkoutForm").addEventListener("submit",event => {
  event.preventDefault();
  document.getElementById("checkoutForm").hidden = true;
  document.getElementById("successMessage").hidden = false;
  cart = [];
  renderCart();
});
document.getElementById("continueShopping").addEventListener("click",() => {
  checkoutModal.close();
  document.getElementById("checkoutForm").hidden = false;
  document.getElementById("successMessage").hidden = true;
  document.getElementById("checkoutForm").reset();
});

renderProducts();
renderCart();
