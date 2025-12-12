// Street Junction — script.js
// Phone number for orders:
const PHONE_NUMBER = "916306202585"; // without + (WhatsApp web accepts country code without plus in wa.me)

// ---------- MENU DATA (copied & improved from your list) ----------
const base = "https://res.cloudinary.com/demo/image/fetch/w_800,h_600,c_fill/";

const menuData = {
  "NOODLES": [
    { name: "Veg Noodles", price: 100, image: "./images/veg-noodles.jpg" },
    { name: "Veg Paneer Noodles", price: 120, image: "./images/veg-noodles.jpg" },
    { name: "Hakka Noodles", price: 120, image: "./images/hakka-noodles.jpg" },
    { name: "Veg Chilli Garlic Noodles", price: 140, image: "./images/hakka-noodles.jpg" },
    { name: "Veg Singapore Noodles", price: 150, image: "./images/veg-singapore-noodles.jpg" }
  ],


  "CHILLI ITEMS": [
    { name: "Chilli Potato", price: 120, image: "./images/chilli-potato.jpg" },
    { name: "Chilli Paneer", price: 180, image: "./images/chilli-paneer.jpg" },
    { name: "Chilli Gobi", price: 150, image: "./images/chilli-gobi.jpg" },
    { name: "Chilli Mushroom", price: 160, image: "./images/chilli-mushroom.jpg" }
  ],

  "MOMOS": [
    { name: "Veg Steam Momos", price: 100, image: "./images/veg-steam-momos.jpg" },
    { name: "Veg Fried Momos", price: 140, image: "./images/veg-fried-momos.jpg" },
    { name: "Veg Kurkure Momos", price: 150, image: "./images/veg-kurkure-momos.jpg" },
    { name: "Veg Paneer Steam", price: 120, image: "./images/veg-paneer-steam-momos.jpg" },
    { name: "Paneer Fried Momos", price: 140, image: "./images/paneer-fried-momos.jpg" },
    { name: "Paneer Kurkure Momos", price: 170, image: "./images/paneer-kurkure-momos.jpg" },
    { name: "Veg Gravy Momos", price: 140, image: "./images/veg-gravy-momos.jpg" },
    { name: "Paneer Gravy Momos", price: 160, image: "./images/paneer-gravy-momos.jpg" }

  ],

  "ROLLS": [
    { name: "Veg Roll", price: 60, image: "./images/veg-roll.jpg" },
    { name: "Veg Paneer Roll", price: 90, image: "./images/veg-paneer-roll.jpg" },
    { name: "Schezwan Roll", price: 100, image: "./images/schezwan-roll.jpg" }
  ],

  "SANDWICH": [
    { name: "Veg Sandwich", price: 70, image: "./images/veg-sandwich.jpg" },
    { name: "Veg Paneer Sandwich", price: 90, image: "./images/veg-paneer-sandwich.jpg" },
    { name: "Veg Cheese Sandwich", price: 90, image: "./images/veg-cheese-sandwich.jpg" },
    { name: "Veg Cheese Paneer Sandwich", price: 100, image: "./images/veg-cheese-paneer-sandwich.jpg" }
  ],

  "BURGER": [
    { name: "Veg Burger", price: 50, image: "./images/veg-burger.jpg" },
    { name: "Veg Paneer Burger", price: 70, image: "./images/veg-paneer-burger.jpg" },
    { name: "Veg Paneer Cheese Burger", price: 80, image: "./images/veg-paneer-cheese-burger.jpg" },
    { name: "Veg Cheese Burger", price: 70, image: "./images/veg-cheese-burger.jpg" }
  ],

  "MAGGI": [
    { name: "Plain Maggi", price: 35, image: "./images/plain-maggi.jpg" },
    { name: "Masala Maggi", price: 45, image: "./images/masala-maggi.jpg" },
    { name: "Veg Masala Maggi", price: 60, image: "./images/veg-masala-maggi.jpg" },
    { name: "Veg Cheese Maggi", price: 70, image: "./images/veg-cheese-maggi.jpg" },
    { name: "Veg Paneer Maggi", price: 70, image: "./images/veg-paneer-maggi.jpg" },
    { name: "Double Cheese Maggi", price: 80, image: "./images/double-cheese-maggi.jpg" },
    { name: "Veg Cheese Panner Maggi", price: 90, image: "./images/veg-cheese-Panner-maggi.jpg" },
    { name: "BUtter Maggi", price: 70, image: "./images/butter-maggi.jpg" }
  ],

  "PAKODA & PARATHA": [
    { name: "Bread Pakoda", price: 20, image: "./images/bread-pakoda.jpg" },
    { name: "Paneer Pakoda", price: 120, image: "./images/paneer-pakoda.jpg" },
    { name: "Gobi Pakoda", price: 100, image: "./images/gobi-pakoda.jpg" },
    { name: "Potato Onion Pakoda", price: 100, image: "./images/potato-onion-pakoda.jpg" },
    { name: "Samosa", price: 10, image: "./images/samosa.jpg" },
    { name: "Chola Samosa", price: 20, image: "./images/chola-samosa.jpg" },
    { name: "Aalu Paratha", price: 30, image: "./images/aalu-paratha.jpg" },
    { name: "Paneer Paratha", price: 60, image: "./images/paneer-paratha.jpg" }
  ],

  "SOUP": [
    { name: "Tomato Soup", price: 60, image: "./images/tomato-soup.jpg" },
    { name: "Hot & Veg Soup", price: 80, image: "./images/hot-veg-soup.jpg" }
  ],

  "RICE": [
    { name: "Veg Fried Rice", price: 120, image: "./images/veg-fried-rice.jpg" },
    { name: "Paneer Fried Rice", price: 150, image: "./images/paneer-fried-rice.jpg" },
    { name: "Schezwan Fried Rice", price: 190, image: "./images/schezwan-fried-rice.jpg" },
    { name: "Singapore Fried Rice", price: 170, image: "./images/singapore-fried-rice.jpg" },
    { name: "Special Biryani Rice", price: 50, image: "./images/special-biryani-rice.jpg" }
  ]
};


// ---------- state ----------
let cart = [];

// ---------- elements ----------
const categoryButtons = document.getElementById('categoryButtons');
const menuContainer = document.getElementById('menuContainer');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const cartButton = document.getElementById('cartButton');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const customerNameInput = document.getElementById('customerName');
const clearSearch = document.getElementById('clearSearch');

// ---------- init ----------
function initCategories(){
  const allBtn = document.createElement('button');
  allBtn.className = 'category-btn active';
  allBtn.textContent = 'All';
  allBtn.dataset.category = 'ALL';
  allBtn.addEventListener('click', ()=>filterByCategory('ALL'));
  categoryButtons.appendChild(allBtn);

  Object.keys(menuData).forEach(cat=>{
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.textContent = cat;
    btn.dataset.category = cat;
    btn.addEventListener('click', ()=>filterByCategory(cat));
    categoryButtons.appendChild(btn);
  });
}

function createCard(item, category){
  const el = document.createElement('article');
  el.className = 'card';
  el.dataset.category = category;
  el.innerHTML = `
    <div class="thumb">
      <img loading="lazy" src="${item.image}" alt="${item.name}" 
      onerror="this.onerror=null;this.src='https://via.placeholder.com/800x600?text=Street+Junction'">
    </div>
    <div class="body">
      <div>
        <div class="food-name">${item.name}</div>
        <div class="food-sub">${category}</div>
      </div>
      <div class="row-between">
        <div class="price">₹${item.price}</div>
        <div class="actions">
          <div class="qty-wrap hidden">
            <button class="qty-btn dec">-</button>
            <div class="qty-num">1</div>
            <button class="qty-btn inc">+</button>
          </div>
          <button class="add-btn">Add</button>
        </div>
      </div>
    </div>
  `;

  const addBtn = el.querySelector('.add-btn');
  const qtyWrap = el.querySelector('.qty-wrap');
  const decBtn = el.querySelector('.dec');
  const incBtn = el.querySelector('.inc');
  const qtyNum = el.querySelector('.qty-num');

  // sync display with cart
  function updateDisplay(){
    const c = cart.find(i=>i.name === item.name);
    if(c){
      qtyWrap.classList.remove('hidden');
      addBtn.classList.add('hidden');
      qtyNum.textContent = c.quantity;
    } else {
      qtyWrap.classList.add('hidden');
      addBtn.classList.remove('hidden');
    }
  }

  addBtn.addEventListener('click', ()=>{
    addToCart(item);
    updateDisplay();
  });
  decBtn.addEventListener('click', ()=>{
    updateQuantity(item.name, -1);
    updateDisplay();
  });
  incBtn.addEventListener('click', ()=>{
    updateQuantity(item.name, 1);
    updateDisplay();
  });

  updateDisplay();
  return el;
}

function renderMenu(filter='ALL', search=''){
  menuContainer.innerHTML = '';
  let found = false;
  const term = search.trim().toLowerCase();

  Object.keys(menuData).forEach(cat=>{
    if(filter !== 'ALL' && filter !== cat) return;
    const items = menuData[cat].filter(it=> it.name.toLowerCase().includes(term) || cat.toLowerCase().includes(term));
    if(items.length === 0) return;

    found = true;
    items.forEach(it=>{
      const card = createCard(it, cat);
      menuContainer.appendChild(card);
    });
  });

  noResults.classList.toggle('hidden', found);
}

// ---------- cart helpers ----------
function saveCart(){ /* optional: can persist to localStorage if you want */ }
function addToCart(item){
  const existing = cart.find(i=>i.name===item.name);
  if(existing) existing.quantity++;
  else cart.push({ name: item.name, price: item.price, quantity:1 });
  updateCartUI();
  renderMenu(currentCategory(), searchInput.value);
}
function updateQuantity(name, delta){
  const it = cart.find(i=>i.name===name);
  if(!it) return;
  it.quantity += delta;
  if(it.quantity <= 0) cart = cart.filter(i=>i.name!==name);
  updateCartUI();
}
function currentCategory(){
  const btn = document.querySelector('.category-btn.active');
  return btn ? btn.dataset.category : 'ALL';
}
function updateCartUI(){
  const totalQty = cart.reduce((s,i)=>s+i.quantity,0);
  cartBadge.textContent = totalQty;
  cartBadge.style.display = totalQty>0 ? 'inline-block' : 'none';
  renderCartItems();
}

function renderCartItems(){
  if(cart.length === 0){
    cartItems.innerHTML = `<div class="no-results">Your cart is empty</div>`;
    cartTotal.innerHTML = '';
    return;
  }
  cartItems.innerHTML = '';
  cart.forEach(item=>{
    const node = document.createElement('div');
    node.className = 'cart-item';
    node.innerHTML = `
      <div class="left">
        <div class="dot">${item.name.charAt(0)}</div>
        <div class="meta">
          <div class="name">${item.name}</div>
          <div class="meta-sub">Qty: ${item.quantity} × ₹${item.price}</div>
        </div>
      </div>
      <div>
        <div class="price">₹${item.price * item.quantity}</div>
      </div>
    `;
    cartItems.appendChild(node);
  });

  const total = cart.reduce((s,i)=>s + i.price * i.quantity, 0);
  cartTotal.innerHTML = `<div class="cart-total"><div>Total</div><div>₹${total}</div></div>`;
}

// ---------- ordering ----------
function placeOrder(){
  if(cart.length === 0){
    alert('Cart is empty — add items before placing order.');
    return;
  }
  const name = customerNameInput.value.trim();
  if(!name){
    customerNameInput.focus();
    alert('Please enter your name before placing the order.');
    return;
  }

  // Build message
  let lines = [];
  lines.push('🍽️ *Street Junction*');
  lines.push(`Customer Name: ${name}`);
  lines.push('');
  lines.push('Items:');
  cart.forEach(i=>{
    lines.push(`${i.name} × ${i.quantity} = ₹${i.price * i.quantity}`);
  });
  const total = cart.reduce((s,i)=>s+i.price*i.quantity,0);
  lines.push('');
  lines.push(`Total: ₹${total}`);
  lines.push('');
  lines.push('Thank you!');

  const message = encodeURIComponent(lines.join('\n'));
  const link = `https://wa.me/${PHONE_NUMBER}?text=${message}`;
  window.open(link, '_blank');

  // keep cart or optionally clear it
}

// ---------- UI actions ----------
function openCart(){ cartModal.classList.remove('hidden'); }
function closeCartModal(){ cartModal.classList.add('hidden'); }

function filterByCategory(cat){
  document.querySelectorAll('.category-btn').forEach(b=>b.classList.remove('active'));
  const btn = Array.from(document.querySelectorAll('.category-btn')).find(b=>b.dataset.category === cat);
  if(btn) btn.classList.add('active');
  renderMenu(cat, searchInput.value);
}

// ---------- events ----------
document.addEventListener('DOMContentLoaded', ()=>{
  initCategories();
  renderMenu();
  updateCartUI();
});

searchInput.addEventListener('input', ()=> renderMenu(currentCategory(), searchInput.value));
clearSearch.addEventListener('click', ()=> { searchInput.value=''; renderMenu(); });

cartButton.addEventListener('click', ()=>{ renderCartItems(); openCart(); });
closeCart.addEventListener('click', closeCartModal);
placeOrderBtn.addEventListener('click', placeOrder);
clearCartBtn.addEventListener('click', ()=>{
  if(confirm('Clear cart?')){ cart = []; updateCartUI(); renderMenu(currentCategory(), searchInput.value); }
});

// small improvement: click outside to close modal
cartModal.addEventListener('click', (e)=>{
  if(e.target === cartModal) closeCartModal();
});
