// === demo data ===
const CATEGORIES = [
  {id:1, title:'Квадроциклы', img:'https://picsum.photos/80/80?random=11'},
  {id:2, title:'Гидроциклы', img:'https://picsum.photos/80/80?random=12'},
  {id:3, title:'Катера', img:'https://picsum.photos/80/80?random=13'},
  {id:4, title:'Двигатели', img:'https://picsum.photos/80/80?random=14'},
  {id:5, title:'Аксессуары', img:'https://picsum.photos/80/80?random=15'},
  {id:6, title:'Защита', img:'https://picsum.photos/80/80?random=16'}
];

const PRODUCTS = [
  {id:101, title:'Жилет спасательный', price:3500, img:'https://picsum.photos/300/200?random=21'},
  {id:102, title:'Насос водонепроницаемый', price:8500, img:'https://picsum.photos/300/200?random=22'},
  {id:103, title:'Очки для воды', price:1200, img:'https://picsum.photos/300/200?random=23'},
  {id:104, title:'Насадка для буксировки', price:4200, img:'https://picsum.photos/300/200?random=24'},
  {id:105, title:'Ремкомплект', price:600, img:'https://picsum.photos/300/200?random=25'},
  {id:106, title:'Сапоги для воды', price:7000, img:'https://picsum.photos/300/200?random=26'},
];

// === state ===
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favs')) || [];

// === DOM refs ===
const categoriesRoot = document.getElementById('categories');
const productsGrid = document.getElementById('productsGrid');
const recommendGrid = document.getElementById('recommendGrid');
const cartItemsCounter = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartContent = document.getElementById('cartContent');
const favBtn = document.getElementById('favBtn');
const favCount = document.getElementById('favCount');

// === render functions ===
function renderCategories(){
  categoriesRoot.innerHTML = '';
  CATEGORIES.forEach(c=>{
    const el = document.createElement('div');
    el.className = 'category';
    el.innerHTML = `<img src="${c.img}" alt="${c.title}" /><p>${c.title}</p>`;
    categoriesRoot.appendChild(el);
  });
}

function renderProducts(){
  productsGrid.innerHTML = '';
  PRODUCTS.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    const inFav = favorites.includes(p.id);
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" data-id="${p.id}" class="product-img" />
      <h4>${p.title}</h4>
      <div class="price">${p.price} ₽</div>
      <div class="actions">
        <button class="btn-small add" data-id="${p.id}">В корзину</button>
        <button class="btn-small fav" data-id="${p.id}">${inFav ? '♥' : '♡'}</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function renderRecommend(){
  recommendGrid.innerHTML = '';
  // show first 4 small cards
  PRODUCTS.slice(0,4).forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <div class="price">${p.price} ₽</div>
      <div class="actions"><button class="btn-small add" data-id="${p.id}">+</button></div>
    `;
    recommendGrid.appendChild(card);
  });
}

function updateCartBadge(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  cartItemsCounter.textContent = count;
  cartItemsCounter.classList.toggle('has', count>0);
}

function updateFavBadge(){
  favCount.textContent = favorites.length || 0;
}

function calcTotal(){
  return cart.reduce((s,i)=>{
    const prod = PRODUCTS.find(p=>p.id===i.id);
    return s + (prod ? prod.price * i.qty : 0);
  },0);
}

function renderCart(){
  cartContent.innerHTML = '';
  if(cart.length===0){
    cartContent.innerHTML = '<p>Корзина пуста</p>';
    cartTotal.textContent = '0';
    return;
  }
  cart.forEach(item=>{
    const prod = PRODUCTS.find(p=>p.id===item.id);
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.title}" />
      <div class="meta">
        <h4>${prod.title}</h4>
        <p>${prod.price} ₽ × ${item.qty} = ${prod.price * item.qty} ₽</p>
      </div>
      <div>
        <button class="btn-small dec" data-id="${item.id}">−</button>
        <button class="btn-small inc" data-id="${item.id}">+</button>
        <button class="remove" data-id="${item.id}">Удалить</button>
      </div>
    `;
    cartContent.appendChild(div);
  });
  cartTotal.textContent = calcTotal();
}

// === actions ===
function addToCart(id, qty=1){
  const found = cart.find(c=>c.id===id);
  if(found) found.qty += qty;
  else cart.push({id, qty});
  persistCart();
  updateCartBadge();
  renderCart();
}

function changeQty(id, delta){
  const idx = cart.findIndex(c=>c.id===id);
  if(idx===-1) return;
  cart[idx].qty += delta;
  if(cart[idx].qty <= 0) cart.splice(idx,1);
  persistCart();
  updateCartBadge();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(c=>c.id!==id);
  persistCart();
  updateCartBadge();
  renderCart();
}

function toggleFav(id){
  if(favorites.includes(id)) favorites = favorites.filter(x=>x!==id);
  else favorites.push(id);
  localStorage.setItem('favs', JSON.stringify(favorites));
  renderProducts();
  updateFavBadge();
}

function persistCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

// === events ===
document.addEventListener('click', (e)=>{
  const addBtn = e.target.closest('.add');
  if(addBtn){
    const id = Number(addBtn.dataset.id);
    addToCart(id,1);
    return;
  }
  const fav = e.target.closest('.fav');
  if(fav){
    const id = Number(fav.dataset.id);
    toggleFav(id);
    return;
  }
  const dec = e.target.closest('.dec');
  if(dec){
    const id = Number(dec.dataset.id);
    changeQty(id, -1);
    return;
  }
  const inc = e.target.closest('.inc');
  if(inc){
    const id = Number(inc.dataset.id);
    changeQty(id, +1);
    return;
  }
  const rem = e.target.closest('.remove');
  if(rem){
    const id = Number(rem.dataset.id);
    removeFromCart(id);
    return;
  }
});

// open cart
cartBtn.addEventListener('click', ()=>{
  renderCart();
  cartModal.classList.add('show');
  cartModal.setAttribute('aria-hidden','false');
});
closeCart.addEventListener('click', ()=>{
  cartModal.classList.remove('show');
  cartModal.setAttribute('aria-hidden','true');
});
cartModal.addEventListener('click', (e)=>{
  if(e.target === cartModal) {
    cartModal.classList.remove('show');
    cartModal.setAttribute('aria-hidden','true');
  }
});

favBtn.addEventListener('click', ()=>{
  alert('Избранное (список id): ' + (favorites.length ? favorites.join(', ') : 'пусто'));
});

// === init ===
function init(){
  renderCategories();
  renderProducts();
  renderRecommend();
  updateCartBadge();
  updateFavBadge();
  // render cart total
  cartTotal.textContent = calcTotal();
}
init();
