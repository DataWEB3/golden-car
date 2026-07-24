let lenis;
try{lenis=new Lenis({duration:1.2,easing:(t)=>Math.min(1,1.001-Math.pow(2,-10*t)),orientation:"vertical",smoothWheel:true});function raf(time){lenis.raf(time);requestAnimationFrame(raf)}requestAnimationFrame(raf)}catch(e){console.log("Lenis not loaded")}

window.addEventListener("load",()=>{setTimeout(()=>{const ls=document.querySelector(".loading-screen");if(ls)ls.classList.add("loaded")},2200)});
setTimeout(()=>{const ls=document.querySelector(".loading-screen");if(ls&&!ls.classList.contains("loaded"))ls.classList.add("loaded")},3500);

const navbar=document.querySelector(".navbar");
window.addEventListener("scroll",()=>{if(window.scrollY>80)navbar?.classList.add("scrolled");else navbar?.classList.remove("scrolled")});

const menuToggle=document.querySelector(".navbar-toggle");
const mobileMenu=document.querySelector(".mobile-menu");
const mobileMenuClose=document.querySelector(".mobile-menu-close");
menuToggle?.addEventListener("click",()=>{mobileMenu?.classList.toggle("open");const spans=menuToggle.querySelectorAll("span");if(mobileMenu?.classList.contains("open")){spans[0].style.transform="rotate(45deg) translate(5px,5px)";spans[1].style.opacity="0";spans[2].style.transform="rotate(-45deg) translate(5px,-5px)"}else{spans[0].style.transform="";spans[1].style.opacity="1";spans[2].style.transform=""}});
mobileMenuClose?.addEventListener("click",()=>{mobileMenu?.classList.remove("open");const spans=menuToggle.querySelectorAll("span");spans[0].style.transform="";spans[1].style.opacity="1";spans[2].style.transform=""});
document.querySelectorAll(".mobile-nav-link").forEach((link)=>{link.addEventListener("click",()=>{mobileMenu?.classList.remove("open");const spans=menuToggle.querySelectorAll("span");spans[0].style.transform="";spans[1].style.opacity="1";spans[2].style.transform=""})});

const heroImages=document.querySelectorAll(".hero-image");
const heroDots=document.querySelectorAll(".hero-dot");
let currentHero=0;
function changeHeroImage(index){heroImages.forEach((img)=>{img.classList.remove("hero-image--active")});heroDots.forEach((dot)=>dot.classList.remove("hero-dot--active"));if(heroImages[index])heroImages[index].classList.add("hero-image--active");if(heroDots[index])heroDots[index].classList.add("hero-dot--active");currentHero=index}
heroDots.forEach((dot,i)=>{dot.addEventListener("click",()=>changeHeroImage(i))});
setInterval(()=>{if(heroImages.length>0){const next=(currentHero+1)%heroImages.length;changeHeroImage(next)}},5000);

const slider=document.getElementById("fleetSlider");
let isDown=false,startX,scrollLeftPos;
slider?.addEventListener("mousedown",(e)=>{isDown=true;slider.style.cursor="grabbing";startX=e.pageX-slider.offsetLeft;scrollLeftPos=slider.scrollLeft});
slider?.addEventListener("mouseleave",()=>{isDown=false;slider.style.cursor="grab"});
slider?.addEventListener("mouseup",()=>{isDown=false;slider.style.cursor="grab"});
slider?.addEventListener("mousemove",(e)=>{if(!isDown)return;e.preventDefault();slider.scrollLeft=scrollLeftPos-(e.pageX-slider.offsetLeft-startX)*2});

window.addEventListener("DOMContentLoaded",()=>{setTimeout(()=>{if(typeof gsap!=="undefined")initGSAP()},2500)});
function initGSAP(){gsap.registerPlugin(ScrollTrigger);gsap.timeline({defaults:{ease:"power3.out"}}).from(".hero-eyebrow",{opacity:0,y:40,duration:0.8}).from(".hero-title",{opacity:0,y:60,duration:1},"-=0.4").from(".hero-divider",{scaleX:0,duration:0.8,ease:"power2.out"},"-=0.5").from(".hero-dots",{opacity:0,y:20,duration:0.6},"-=0.3").from(".search-widget",{opacity:0,y:60,duration:0.8},"-=0.2").from(".scroll-indicator",{opacity:0,duration:0.6},"-=0.2");gsap.to(".hero-content",{y:-100,opacity:0,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});gsap.to(".hero-bg",{y:-150,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});document.querySelectorAll(".section-header[data-animate]").forEach((el)=>{gsap.from(el,{opacity:0,y:60,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 85%",toggleActions:"play none none reverse"}})});document.querySelectorAll(".fleet-card").forEach((card,i)=>{gsap.from(card,{opacity:0,y:80,duration:0.8,delay:(parseInt(card.dataset.delay)||i*100)/1000,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 90%",toggleActions:"play none none reverse"}})});document.querySelectorAll(".impressions-image").forEach((img)=>{gsap.from(img,{opacity:0,scale:1.1,duration:1.2,ease:"power2.out",scrollTrigger:{trigger:img,start:"top 85%",toggleActions:"play none none reverse"}})});document.querySelectorAll(".impressions-text [data-animate]").forEach((el)=>{gsap.from(el,{opacity:0,y:40,duration:0.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 80%",toggleActions:"play none none reverse"}})});document.querySelectorAll(".benefit-card").forEach((card,i)=>{gsap.from(card,{opacity:0,y:60,duration:0.8,delay:(parseInt(card.dataset.delay)||i*150)/1000,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 90%",toggleActions:"play none none reverse"}})});gsap.from(".footer",{opacity:0,y:40,duration:0.8,scrollTrigger:{trigger:".footer",start:"top 90%",toggleActions:"play none none reverse"}});document.querySelectorAll(".impressions-image").forEach((img)=>{const imgEl=img.querySelector("img");if(!imgEl)return;gsap.to(imgEl,{y:-30,ease:"none",scrollTrigger:{trigger:img,start:"top bottom",end:"bottom top",scrub:1}})});document.querySelectorAll(".stat-item").forEach((item,i)=>{gsap.from(item,{opacity:0,y:60,duration:0.8,delay:i*0.1,ease:"power3.out",scrollTrigger:{trigger:item,start:"top 90%",toggleActions:"play none none reverse"}})});document.querySelectorAll(".faq-item").forEach((item,i)=>{gsap.from(item,{opacity:0,y:40,duration:0.6,delay:i*0.08,ease:"power3.out",scrollTrigger:{trigger:item,start:"top 90%",toggleActions:"play none none reverse"}})});gsap.from(".map-container",{opacity:0,y:60,duration:0.8,scrollTrigger:{trigger:".map-section",start:"top 85%",toggleActions:"play none none reverse"}})}

document.querySelectorAll('a[href^="#"]').forEach((anchor)=>{anchor.addEventListener("click",function(e){e.preventDefault();const target=document.querySelector(this.getAttribute("href"));if(target)lenis?.scrollTo(target,{offset:-80})})});

document.querySelectorAll(".fleet-card").forEach((card)=>{const image=card.querySelector(".fleet-card-image img");if(!image)return;card.addEventListener("mousemove",(e)=>{const rect=card.getBoundingClientRect();const x=e.clientX-rect.left,y=e.clientY-rect.top;const rotateX=((y-rect.height/2)/(rect.height/2))*-5;const rotateY=((x-rect.width/2)/(rect.width/2))*5;image.style.transform="scale(1.05) perspective(1000px) rotateX("+rotateX+"deg) rotateY("+rotateY+"deg)"});card.addEventListener("mouseleave",()=>{image.style.transform="scale(1) perspective(1000px) rotateX(0) rotateY(0)"})});

document.querySelectorAll('.search-widget input[type="date"]').forEach((input)=>{const today=new Date();const tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);const fmt=(d)=>d.toISOString().split("T")[0];const label=input.closest(".search-field")?.querySelector("label")?.textContent||"";if(label.includes("получения"))input.value=fmt(today);else if(label.includes("возврата"))input.value=fmt(tomorrow)});

var rippleStyle=document.createElement("style");
rippleStyle.textContent="@keyframes rippleEffect{to{transform:scale(2.5);opacity:0}}";
document.head.appendChild(rippleStyle);

// ========== BOOKING SYSTEM ==========
var bookingOverlay=document.getElementById("bookingOverlay");
var bookingClose=document.getElementById("bookingClose");
var panel1=document.getElementById("panel1");
var panel2=document.getElementById("panel2");
var panel3=document.getElementById("panel3");
var stepLabel=document.getElementById("stepLabel");
var steps=document.querySelectorAll(".step-dot");
var selectedCar={name:"",price:0,img:""};

function goToStep(n){
  panel1.classList.toggle("booking-panel--active",n===1);
  panel2.classList.toggle("booking-panel--active",n===2);
  panel3.classList.toggle("booking-panel--active",n===3);
  steps.forEach(function(s,i){s.classList.remove("step-dot--active","step-dot--done");if(i+1===n)s.classList.add("step-dot--active");else if(i+1<n)s.classList.add("step-dot--done")});
  var labels=["Детали бронирования","Оплата","Подтверждение"];
  stepLabel.textContent=labels[n-1];
}

function openBooking(car,price,img){
  selectedCar={name:car,price:price,img:img};
  document.getElementById("bookCarName").textContent=car;
  document.getElementById("bookCarPrice").textContent=price.toLocaleString()+" ₽/день";
  document.getElementById("bookCarImg").src=img;
  document.getElementById("bookCarImg").alt=car;
  document.getElementById("sumPerDay").textContent=price.toLocaleString()+" ₽";
  updateSummary();
  bookingOverlay.classList.add("open");
  goToStep(1);
}

function updateSummary(){
  var days=parseInt(document.getElementById("bookDays").value)||1;
  var total=selectedCar.price*days;
  document.getElementById("sumDays").textContent=days;
  document.getElementById("sumTotal").textContent=total.toLocaleString()+" ₽";
  document.getElementById("payTotal").textContent=total.toLocaleString()+" ₽";
}

document.querySelectorAll(".btn-book").forEach(function(btn){
  btn.addEventListener("click",function(e){
    e.preventDefault();
    openBooking(this.dataset.car,parseInt(this.dataset.price),this.dataset.img);
  });
});

bookingClose.addEventListener("click",function(){bookingOverlay.classList.remove("open")});
bookingOverlay.addEventListener("click",function(e){if(e.target===bookingOverlay)bookingOverlay.classList.remove("open")});

document.getElementById("daysMinus").addEventListener("click",function(){var inp=document.getElementById("bookDays");var v=parseInt(inp.value)||1;if(v>1){inp.value=v-1;updateSummary()}});
document.getElementById("daysPlus").addEventListener("click",function(){var inp=document.getElementById("bookDays");var v=parseInt(inp.value)||1;if(v<30){inp.value=v+1;updateSummary()}});
document.getElementById("bookDays").addEventListener("change",updateSummary);

(function(){var today=new Date();var fmt=function(d){return d.toISOString().split("T")[0]};var ds=document.getElementById("bookDateStart");if(ds){ds.value=fmt(today);ds.min=fmt(today)}})();

document.getElementById("toPayment").addEventListener("click",function(){
  var name=document.getElementById("bookName").value.trim();
  var phone=document.getElementById("bookPhone").value.trim();
  if(!name){showToast("Заполните имя","Укажите ваше имя","warning");document.getElementById("bookName").focus();return}
  if(!phone){showToast("Заполните телефон","Укажите номер телефона","warning");document.getElementById("bookPhone").focus();return}
  goToStep(2);
});

["payCardNumber","payCardExp","payCardName","payCardCvc"].forEach(function(id){
  var el=document.getElementById(id);
  if(!el)return;
  el.addEventListener("input",function(){
    var val=this.value;
    if(id==="payCardNumber"){val=val.replace(/\D/g,"").replace(/(.{4})/g,"$1 ").trim().substring(0,19);this.value=val;document.getElementById("cardNumberPreview").textContent=val||"•••• •••• •••• ••••"}
    if(id==="payCardExp"){val=val.replace(/\D/g,"").replace(/(\d{2})(\d)/,"$1/$2").substring(0,5);this.value=val;document.getElementById("cardExpPreview").textContent=val||"ММ/ГГ"}
    if(id==="payCardName"){document.getElementById("cardNamePreview").textContent=val.toUpperCase()||"ВАШЕ ИМЯ"}
    if(id==="payCardCvc"){this.value=val.replace(/\D/g,"").substring(0,3)}
  });
});

function generateReceipt(){
  var date=document.getElementById("bookDateStart").value;
  var days=document.getElementById("bookDays").value;
  var name=document.getElementById("bookName").value;
  var phone=document.getElementById("bookPhone").value;
  var total=selectedCar.price*parseInt(days);
  var orderNum="GC-"+Date.now().toString(36).toUpperCase();
  document.getElementById("receiptBody").innerHTML=
    '<div class="receipt-row"><span>Номер заказа</span><span>'+orderNum+'</span></div>'+
    '<div class="receipt-row"><span>Автомобиль</span><span>'+selectedCar.name+'</span></div>'+
    '<div class="receipt-row"><span>Клиент</span><span>'+name+'</span></div>'+
    '<div class="receipt-row"><span>Телефон</span><span>'+phone+'</span></div>'+
    '<div class="receipt-row"><span>Дата получения</span><span>'+date+'</span></div>'+
    '<div class="receipt-row"><span>Количество дней</span><span>'+days+'</span></div>'+
    '<div class="receipt-row"><span>Стоимость в день</span><span>'+selectedCar.price.toLocaleString()+' ₽</span></div>'+
    '<div class="receipt-row receipt-row--bold"><span>Итого оплачено</span><span>'+total.toLocaleString()+' ₽</span></div>'+
    '<div class="receipt-row"><span>Статус</span><span style="color:var(--gold)">✓ Оплачено</span></div>';
}

document.getElementById("printReceipt").addEventListener("click",function(){
  var receiptHTML=document.querySelector(".receipt").innerHTML||"";
  var win=window.open("","","width=500,height=700");
  win.document.write('<html><head><title>Чек GoldenCar</title><style>body{font-family:Georgia,serif;padding:40px;background:#fff;color:#000;text-align:center}h2{font-size:22px;margin-bottom:4px}p{color:#666;font-size:13px;margin:2px 0}hr{border:none;border-top:1px dashed #ccc;margin:16px 0}.row{display:flex;justify-content:space-between;font-size:13px;padding:4px 0}.bold{font-weight:bold;font-size:15px;border-top:1px dashed #ccc;padding-top:8px;margin-top:4px}.gold{color:#C9A96E}.footer{font-size:11px;color:#999;margin-top:20px}</style></head><body><h2>GoldenCar</h2><p>Премиальная аренда автомобилей</p><hr>'+receiptHTML.replace(/<button[\s\S]*?<\/button>/g,"").replace(/<div class="receipt-actions">[\s\S]*?<\/div>/,"").replace(/<div class="receipt-check">[\s\S]*?<\/div>/,'<div style="font-size:40px;color:#C9A96E;margin-bottom:10px">✓</div>')+'<hr><div class="footer">+7 (495) 123-45-67 · info@goldencar.ru</div><scr'+'ipt>window.print()</scr'+'ipt></body></html>');
  win.document.close();
});

document.getElementById("closeReceipt").addEventListener("click",function(){bookingOverlay.classList.remove("open");goToStep(1)});

// ========== ORDER CHECK SYSTEM ==========
var orderResultOverlay=document.getElementById("orderResultOverlay");
var orderResultClose=document.getElementById("orderResultClose");
var orderResultContent=document.getElementById("orderResultContent");
var orderCheckInput=document.getElementById("orderCheckInput");
var orderCheckBtn=document.getElementById("orderCheckBtn");

// Save order to localStorage
function saveOrder(orderData){
  var orders=JSON.parse(localStorage.getItem("goldencar_orders")||"[]");
  orders.push(orderData);
  localStorage.setItem("goldencar_orders",JSON.stringify(orders));
}

// Search order by number
function searchOrder(orderNum){
  orderNum=orderNum.trim().toUpperCase();
  var orders=JSON.parse(localStorage.getItem("goldencar_orders")||"[]");
  for(var i=0;i<orders.length;i++){
    if(orders[i].orderNum.toUpperCase()===orderNum){
      return orders[i];
    }
  }
  return null;
}

// Display order result
function displayOrderResult(order){
  if(!order){
    orderResultContent.innerHTML=
      '<div class="order-result-search">' +
      '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
      '<h3 class="order-result-title">Заказ не найден</h3>' +
      '<p class="order-result-subtitle">Проверьте номер заказа и попробуйте снова</p>' +
      '</div>';
    orderResultOverlay.classList.add("open");
    showToast("Заказ не найден","Проверьте номер заказа","error");
    return;
  }
  
  var statusClass=order.status==="paid"?"order-result-status--paid":"order-result-status--pending";
  var statusText=order.status==="paid"?"Оплачен":"В обработке";
  
  orderResultContent.innerHTML=
    '<div class="order-result-order">' +
    '<div class="order-result-order-header">' +
    '<span class="order-result-order-id">Заказ '+order.orderNum+'</span>' +
    '<span class="order-result-status '+statusClass+'">'+statusText+'</span>' +
    '</div>' +
    '<div class="order-result-details">' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Автомобиль</span><span class="order-result-detail-value">'+order.car+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Клиент</span><span class="order-result-detail-value">'+order.client+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Телефон</span><span class="order-result-detail-value">'+order.phone+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Дата получения</span><span class="order-result-detail-value">'+order.date+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Количество дней</span><span class="order-result-detail-value">'+order.days+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Стоимость в день</span><span class="order-result-detail-value">'+order.perDay+' </span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Доп. услуги</span><span class="order-result-detail-value">'+(order.extras||"нет")+'</span></div>' +
    '<div class="order-result-detail"><span class="order-result-detail-label">Итого оплачено</span><span class="order-result-detail-value gold">'+order.total+'</span></div>' +
    '</div>' +
    '</div>' +
    '<button class="btn-gold btn-full order-result-close-btn" id="orderResultCloseBtn">Закрыть</button>';
  
  orderResultOverlay.classList.add("open");
  
  document.getElementById("orderResultCloseBtn").addEventListener("click",function(){
    orderResultOverlay.classList.remove("open");
  });
}

// Check button click
orderCheckBtn.addEventListener("click",function(){
  var orderNum=orderCheckInput.value.trim();
  if(!orderNum){
    showToast("Введите номер заказа","Укажите номер из чека","warning");
    return;
  }
  var order=searchOrder(orderNum);
  displayOrderResult(order);
});

// Enter key support
orderCheckInput.addEventListener("keypress",function(e){
  if(e.key==="Enter"){
    orderCheckBtn.click();
  }
});

// Close order result
orderResultClose.addEventListener("click",function(){orderResultOverlay.classList.remove("open")});
orderResultOverlay.addEventListener("click",function(e){if(e.target===orderResultOverlay)orderResultOverlay.classList.remove("open")});

// Save order on payment
document.getElementById("payBtn").addEventListener("click",function(){
  var cardNum=document.getElementById("payCardNumber").value.replace(/\s/g,"");
  if(cardNum.length<16){showToast("Ошибка оплаты","Введите номер карты полностью","error");return}
  
  // Generate order
  var orderNum="GC-"+Date.now().toString(36).toUpperCase();
  var days=parseInt(document.getElementById("bookDays").value)||1;
  var extrasPerDay=getExtrasTotal();
  var extrasTotal=extrasPerDay*days;
  var grandTotal=selectedCar.price*days+extrasTotal;
  var extrasList=[];
  document.querySelectorAll(".extras-checkbox").forEach(function(cb){
    if(cb.checked){
      var item=cb.closest(".extras-item");
      var nameEl=item.querySelector(".extras-name");
      if(nameEl)extrasList.push(nameEl.textContent);
    }
  });
  var orderData={
    orderNum:orderNum,
    car:selectedCar.name,
    client:document.getElementById("bookName").value,
    phone:document.getElementById("bookPhone").value,
    date:document.getElementById("bookDateStart").value,
    days:days,
    perDay:selectedCar.price.toLocaleString()+" \u20BD",
    extras:extrasList.join(", ")||"нет",
    total:grandTotal.toLocaleString()+" \u20BD",
    status:"paid",
    timestamp:Date.now()
  };
  
  // Save to localStorage
  saveOrder(orderData);
  
  goToStep(3);
  generateReceipt(orderNum);
  showToast("Оплата прошла успешно!","Заказ "+orderNum+" подтверждён","success");
});

function generateReceipt(orderNum){
  var date=document.getElementById("bookDateStart").value;
  var days=parseInt(document.getElementById("bookDays").value)||1;
  var name=document.getElementById("bookName").value;
  var phone=document.getElementById("bookPhone").value;
  var extrasPerDay=getExtrasTotal();
  var extrasTotal=extrasPerDay*days;
  var grandTotal=selectedCar.price*days+extrasTotal;
  var extrasText=extrasPerDay>0?extrasPerDay.toLocaleString()+" \u20BD/день":"нет";
  document.getElementById("receiptBody").innerHTML=
    '<div class="receipt-row"><span>Номер заказа</span><span>'+orderNum+'</span></div>'+
    '<div class="receipt-row"><span>Автомобиль</span><span>'+selectedCar.name+'</span></div>'+
    '<div class="receipt-row"><span>Клиент</span><span>'+name+'</span></div>'+
    '<div class="receipt-row"><span>Телефон</span><span>'+phone+'</span></div>'+
    '<div class="receipt-row"><span>Дата получения</span><span>'+date+'</span></div>'+
    '<div class="receipt-row"><span>Количество дней</span><span>'+days+'</span></div>'+
    '<div class="receipt-row"><span>Стоимость в день</span><span>'+selectedCar.price.toLocaleString()+' \u20BD</span></div>'+
    '<div class="receipt-row"><span>Доп. услуги</span><span>'+extrasText+'</span></div>'+
    '<div class="receipt-row receipt-row--bold"><span>Итого оплачено</span><span>'+grandTotal.toLocaleString()+' \u20BD</span></div>'+
    '<div class="receipt-row"><span>Статус</span><span style="color:var(--gold)">\u2713 Оплачено</span></div>';
}

// ========== TOAST NOTIFICATIONS ==========
var toastContainer=document.getElementById("toastContainer");
function showToast(title,message,type){
  type=type||"success";
  var icons={
    success:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
    error:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    warning:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
  };
  var toast=document.createElement("div");
  toast.className="toast toast--"+type;
  toast.innerHTML='<div class="toast-icon">'+(icons[type]||icons.success)+'</div><div class="toast-body"><div class="toast-title">'+title+'</div><div class="toast-message">'+(message||"")+'</div></div>';
  toastContainer.appendChild(toast);
  setTimeout(function(){toast.classList.add("toast--show")},10);
  setTimeout(function(){
    toast.classList.remove("toast--show");
    setTimeout(function(){if(toast.parentNode)toast.parentNode.removeChild(toast)},500);
  },4000);
}

// ========== STATS COUNTER ==========
function animateCounter(el){
  var target=parseInt(el.dataset.count)||0;
  var suffix=el.dataset.suffix||"";
  var duration=2000;
  var startTime=null;
  function step(timestamp){
    if(!startTime)startTime=timestamp;
    var progress=Math.min((timestamp-startTime)/duration,1);
    var eased=1-Math.pow(1-progress,3);
    var value=Math.floor(eased*target);
    el.textContent=value.toLocaleString("ru-RU")+suffix;
    if(progress<1)requestAnimationFrame(step);
    else el.textContent=target.toLocaleString("ru-RU")+suffix;
  }
  requestAnimationFrame(step);
}
var statsAnimated=false;
function checkStatsScroll(){
  if(statsAnimated)return;
  var section=document.querySelector(".stats-section");
  if(!section)return;
  var rect=section.getBoundingClientRect();
  if(rect.top<window.innerHeight*0.75){
    statsAnimated=true;
    document.querySelectorAll(".stat-item").forEach(function(item){
      var numEl=item.querySelector(".stat-number");
      if(numEl)animateCounter(numEl);
    });
  }
}
window.addEventListener("scroll",checkStatsScroll);
window.addEventListener("load",function(){setTimeout(checkStatsScroll,2500)});

// ========== FLEET FILTERS ==========
var filterChips=document.querySelectorAll(".filter-chip");
var priceFilter=document.getElementById("priceFilter");
var priceLabel=document.getElementById("priceLabel");
var fleetCards=document.querySelectorAll(".fleet-card");

function applyFilters(){
  var activeBrand="all";
  filterChips.forEach(function(chip){
    if(chip.classList.contains("filter-chip--active"))activeBrand=chip.dataset.filter;
  });
  var maxPrice=parseInt(priceFilter.value)||0;
  priceLabel.textContent=maxPrice>0?maxPrice.toLocaleString("ru-RU")+" \u20BD":"\u221E";
  fleetCards.forEach(function(card){
    var brand=card.dataset.brand||"";
    var cardPrice=parseInt(card.dataset.price)||0;
    var brandMatch=activeBrand==="all"||brand===activeBrand;
    var priceMatch=maxPrice===0||cardPrice<=maxPrice;
    if(brandMatch&&priceMatch){
      card.style.display="";
      card.classList.remove("fleet-card--filtered-out");
    }else{
      card.style.display="none";
      card.classList.add("fleet-card--filtered-out");
    }
  });
}
filterChips.forEach(function(chip){
  chip.addEventListener("click",function(){
    filterChips.forEach(function(c){c.classList.remove("filter-chip--active")});
    chip.classList.add("filter-chip--active");
    applyFilters();
  });
});
priceFilter.addEventListener("change",applyFilters);

// ========== FAQ ACCORDION ==========
document.querySelectorAll(".faq-question").forEach(function(q){
  q.addEventListener("click",function(){
    var item=q.closest(".faq-item");
    var isOpen=item.classList.contains("faq-item--open");
    document.querySelectorAll(".faq-item").forEach(function(i){i.classList.remove("faq-item--open")});
    if(!isOpen)item.classList.add("faq-item--open");
  });
});

// ========== BOOKING EXTRAS ==========
function getExtrasTotal(){
  var total=0;
  document.querySelectorAll(".extras-checkbox").forEach(function(cb){
    if(cb.checked)total+=parseInt(cb.dataset.price)||0;
  });
  return total;
}

// Update the updateSummary function to include extras
var originalUpdateSummary=updateSummary;
updateSummary=function(){
  var days=parseInt(document.getElementById("bookDays").value)||1;
  var extrasPerDay=getExtrasTotal();
  var extrasTotal=extrasPerDay*days;
  var baseTotal=selectedCar.price*days;
  var grandTotal=baseTotal+extrasTotal;
  document.getElementById("sumDays").textContent=days;
  var extrasRow=document.getElementById("extrasRow");
  if(extrasPerDay>0){
    extrasRow.style.display="flex";
    document.getElementById("sumExtras").textContent=extrasPerDay.toLocaleString()+" \u20BD";
  }else{
    extrasRow.style.display="none";
  }
  document.getElementById("sumTotal").textContent=grandTotal.toLocaleString()+" \u20BD";
  document.getElementById("payTotal").textContent=grandTotal.toLocaleString()+" \u20BD";
};

// Re-attach extras checkbox listeners
document.querySelectorAll(".extras-checkbox").forEach(function(cb){
  cb.addEventListener("change",updateSummary);
});

console.log("GoldenCar loaded");

// Scroll animation for order-check-section
function checkScroll(){
  var section=document.querySelector(".order-check-section");
  if(!section)return;
  var rect=section.getBoundingClientRect();
  if(rect.top<window.innerHeight*0.8){
    section.classList.add("visible");
  }
}
window.addEventListener("scroll",checkScroll);
window.addEventListener("load",function(){setTimeout(checkScroll,100)});