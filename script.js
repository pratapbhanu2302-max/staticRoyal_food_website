const foods=[
{name:"Paneer Butter Masala",cat:"North Indian",price:220,img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80",desc:"Creamy tomato gravy with soft paneer.",rating:"4.9"},
{name:"Shahi Paneer",cat:"North Indian",price:230,img:"https://images.unsplash.com/photo-1631515242808-497c3fbd3972?auto=format&fit=crop&w=700&q=80",desc:"Rich royal paneer cooked in a silky gravy.",rating:"4.8"},
{name:"Khadhai Paneer",cat:"North Indian",price:330,img:"https://images.unsplash.com/photo-1631515242808-497c3fbd3972?auto=format&fit=crop&w=700&q=80",desc:"Rich royal paneer cooked in a silky gravy.",rating:"4.9"},
{name:"Masala Dosa",cat:"South Indian",price:150,img:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80",desc:"Crispy dosa served with chutney and sambar.",rating:"4.8"},
{name:"Idli Sambar",cat:"South Indian",price:110,img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80",desc:"Soft steamed idlis with hot sambar.",rating:"4.7"},
{name:"Dal Baati Churma",cat:"Rajasthani",price:260,img:"https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80",desc:"Traditional Rajasthani comfort food platter.",rating:"4.9"},
{name:"Rajasthani Thali",cat:"Rajasthani",price:320,img:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",desc:"A royal platter with multiple regional flavours.",rating:"4.9"},
{name:"Gujarati Thali",cat:"Gujarati",price:300,img:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=80",desc:"Sweet, savoury and spicy Gujarati classics.",rating:"4.8"},
{name:"Veg Hakka Noodles",cat:"Chinese",price:170,img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80",desc:"Wok-tossed noodles with fresh vegetables.",rating:"4.6"},
{name:"Veg Manchurian",cat:"Chinese",price:180,img:"https://images.unsplash.com/photo-1625398407796-82650a8c2f11?auto=format&fit=crop&w=700&q=80",desc:"Crispy veg balls in a tangy sauce.",rating:"4.7"},
{name:"Samosa Cutlet",cat:"Dessert",price:90,img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",desc:"Warm milk-solid dumplings in sugar syrup.",rating:"4.9"},
{name:"Rasmalai",cat:"Dessert",price:120,img:"https://images.unsplash.com/photo-1666190094760-4e8b1c9b1f7a?auto=format&fit=crop&w=700&q=80",desc:"Soft cheese dumplings in chilled saffron milk.",rating:"4.8"},
{name:"Lassi",cat:"Dessert",price:80,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",desc:"Creamy chilled traditional yogurt drink.",rating:"4.8"}
];
let cart=JSON.parse(localStorage.getItem("royalfoodCart")||"[]");

const foodGrid=document.getElementById("foodGrid");
function renderFoods(category="All"){
  if(!foodGrid)return;
  foodGrid.innerHTML=foods.filter(f=>category==="All"||f.cat===category).map((f,i)=>`
  <article class="food-card reveal visible">
    <img src="${f.img}" alt="${f.name}" loading="lazy">
    <div class="food-info"><h3>${f.name}</h3><p>${f.desc}</p>
    <div class="food-meta"><b class="price">₹${f.price}</b><span class="rating">⭐ ${f.rating}</span></div>
    <button class="order-btn" onclick="addToCart(${foods.indexOf(f)})">Add to Cart</button></div>
  </article>`).join("");
}
renderFoods();

document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");renderFoods(btn.dataset.category);
}));

function saveCart(){localStorage.setItem("royalfoodCart",JSON.stringify(cart));updateCart();}
function addToCart(index){const f=foods[index];const item=cart.find(x=>x.name===f.name);if(item)item.qty++;else cart.push({...f,qty:1});saveCart();openCart();}
function changeQty(name,delta){const item=cart.find(x=>x.name===name);if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.name!==name);saveCart();}}
function updateCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0);const countEl=document.getElementById("cartCount");if(countEl)countEl.textContent=count;
 const box=document.getElementById("cartItems"),totalEl=document.getElementById("cartTotal");if(!box)return;
 box.innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><img src="${x.img}"><div style="flex:1"><b>${x.name}</b><div>₹${x.price} × ${x.qty}</div><div class="qty"><button onclick="changeQty('${x.name.replaceAll("'","\\'")}',-1)">−</button> ${x.qty} <button onclick="changeQty('${x.name.replaceAll("'","\\'")}',1)">+</button></div></div></div>`).join(""):"<p style='padding:25px 0;color:#777'>Your cart is empty.</p>";
 totalEl.textContent="₹"+cart.reduce((s,x)=>s+x.price*x.qty,0);
}
updateCart();

const cartPanel=document.getElementById("cartPanel"),backdrop=document.getElementById("cartBackdrop");
function openCart(){cartPanel?.classList.add("open");backdrop?.classList.add("show");}
function closeCart(){cartPanel?.classList.remove("open");backdrop?.classList.remove("show")}
document.getElementById("cartBtn")?.addEventListener("click",openCart);
document.getElementById("closeCart")?.addEventListener("click",closeCart);
backdrop?.addEventListener("click",closeCart);
document.getElementById("checkout")?.addEventListener("click",()=>{
 if(!cart.length){alert("Please add food to your cart first.");return}
 document.getElementById("orderModal").classList.add("show");closeCart();
});
document.getElementById("modalClose")?.addEventListener("click",()=>document.getElementById("orderModal").classList.remove("show"));
document.getElementById("orderForm")?.addEventListener("submit",e=>{
 e.preventDefault();const order="RF"+Math.floor(100000+Math.random()*900000);
 alert(`Order placed successfully! Your order number is ${order}.`);
 cart=[];saveCart();document.getElementById("orderModal").classList.remove("show");e.target.reset();
});
document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();alert("Thanks! Your message has been sent to RoyalFood.");e.target.reset();});

const navbar=document.getElementById("navbar");
window.addEventListener("scroll",()=>{
 navbar?.classList.toggle("scrolled",scrollY>40);
 document.querySelectorAll("main section[id]").forEach(sec=>{const r=sec.getBoundingClientRect();if(r.top<=130&&r.bottom>=130){document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+sec.id));}});
});
document.getElementById("menuToggle")?.addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks")?.classList.remove("open")));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(x=>observer.observe(x));
const counterObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const el=e.target,target=+el.dataset.target;let n=0;const step=Math.max(1,Math.ceil(target/40));const timer=setInterval(()=>{n=Math.min(target,n+step);el.textContent=n===48?"4.8":n;if(n>=target)clearInterval(timer)},30);counterObserver.unobserve(el)}}),{threshold:.8});
document.querySelectorAll(".counter").forEach(x=>counterObserver.observe(x));

window.addEventListener("load",()=>{setTimeout(()=>{const l=document.getElementById("loader");if(l){l.style.opacity="0";setTimeout(()=>l.remove(),500)}},500)});

document.getElementById("showPass")?.addEventListener("click",()=>{const p=document.getElementById("password");p.type=p.type==="password"?"text":"password"});
document.getElementById("loginForm")?.addEventListener("submit",e=>{
 e.preventDefault();const msg=document.getElementById("loginMessage");msg.textContent="Login successful! Welcome to RoyalFood.";msg.style.color="#9a671b";msg.style.marginTop="15px";e.target.reset();
});
document.getElementById("createAccount")?.addEventListener("click",e=>{e.preventDefault();alert("Registration UI can be connected to your backend here.");});
