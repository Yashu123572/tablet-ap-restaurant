const dishes=[
 {id:1,name:'Paneer Tikka',desc:'Smoky paneer with mint chutney',price:220,emoji:'🍢'},
 {id:2,name:'Veg Biryani',desc:'Aromatic rice with garden vegetables',price:180,emoji:'🍛'},
 {id:3,name:'Masala Dosa',desc:'Crispy dosa with potato filling',price:140,emoji:'🥞'},
 {id:4,name:'Chole Bhature',desc:'Spiced chickpeas with fluffy bhature',price:160,emoji:'🥘'},
 {id:5,name:'Mango Lassi',desc:'Chilled creamy mango drink',price:90,emoji:'🥭'},
 {id:6,name:'Gulab Jamun',desc:'Warm dessert with cardamom syrup',price:80,emoji:'🍮'}
];
let cart={};let orders=JSON.parse(localStorage.getItem('tabletap-orders')||'[]');
const menu=document.querySelector('#menu'),cartItems=document.querySelector('#cartItems');
function renderMenu(){menu.innerHTML=dishes.map(d=>`<article class="dish"><div class="dish-art">${d.emoji}</div><h3>${d.name}</h3><p>${d.desc}</p><div class="dish-bottom"><span class="price">₹${d.price}</span><button class="add" data-add="${d.id}">Add +</button></div></article>`).join('')}
function renderCart(){let entries=Object.entries(cart).filter(([,q])=>q>0);let count=entries.reduce((s,[,q])=>s+q,0);let total=entries.reduce((s,[id,q])=>s+dishes.find(d=>d.id==id).price*q,0);document.querySelector('#cartCount').textContent=count+' items';document.querySelector('#total').textContent='₹'+total;document.querySelector('#placeOrder').disabled=!count;cartItems.innerHTML=entries.length?entries.map(([id,q])=>{let d=dishes.find(x=>x.id==id);return `<div class="cart-row"><span>${d.name} × ${q}</span><span class="qty"><button data-minus="${id}">−</button> ${q} <button data-plus="${id}">+</button></span><b>₹${d.price*q}</b></div>`}).join(''):'<p class="muted">Add a dish to start your order.</p>'}
menu.addEventListener('click',e=>{let id=e.target.dataset.add;if(id){cart[id]=(cart[id]||0)+1;renderCart()}});
cartItems.addEventListener('click',e=>{let id=e.target.dataset.plus||e.target.dataset.minus;if(!id)return;cart[id]=(cart[id]||0)+(e.target.dataset.plus?1:-1);if(cart[id]<=0)delete cart[id];renderCart()});
document.querySelector('#placeOrder').addEventListener('click',()=>{let items=Object.entries(cart).map(([id,q])=>({name:dishes.find(d=>d.id==id).name,qty:q}));let order={id:'TT'+Date.now().toString().slice(-6),table:'04',items,status:'Received',time:new Date().toLocaleTimeString()};orders.unshift(order);localStorage.setItem('tabletap-orders',JSON.stringify(orders));cart={};renderCart();alert('Demo order placed! Open Kitchen view to see it.')});
function renderOrders(){let el=document.querySelector('#orders');el.innerHTML=orders.length?orders.map(o=>`<article class="order-card"><span class="status">${o.status}</span><h3>Order ${o.id} · Table ${o.table}</h3><p class="muted">${o.time}</p><ul>${o.items.map(i=>`<li>${i.name} × ${i.qty}</li>`).join('')}</ul><div class="order-actions"><button data-status="Preparing" data-id="${o.id}">Start preparing</button><button data-status="Ready" data-id="${o.id}">Mark ready</button></div></article>`).join(''):'<p class="muted">No orders yet. Place a demo order from customer view.</p>'}
document.querySelector('#orders').addEventListener('click',e=>{let id=e.target.dataset.id;if(!id)return;let o=orders.find(x=>x.id===id);o.status=e.target.dataset.status;localStorage.setItem('tabletap-orders',JSON.stringify(orders));renderOrders()});
let kitchen=false;document.querySelector('#roleToggle').addEventListener('click',()=>{kitchen=!kitchen;document.querySelector('#customerView').hidden=kitchen;document.querySelector('#kitchenView').hidden=!kitchen;document.querySelector('#roleToggle').textContent=kitchen?'Switch to Customer':'Switch to Kitchen';if(kitchen)renderOrders()});
renderMenu();renderCart();renderOrders();
