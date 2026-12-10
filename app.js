const KEY='otentic-demo-v1';
const LOCAL_IMAGES=['image.png','image%20(1).png','image%20(2).png','image%20(3).png'];
const rooms=[
  {id:'single',name:'Single Room',size:'Size to confirm',bed:'Bed type to confirm',price:35000,status:'Available',units:1,amenities:'Wi-Fi · AC · TV',image:LOCAL_IMAGES[1]},
  {id:'one',name:'One Bedroom Apartment',size:'Size to confirm',bed:'Bed type to confirm',price:55000,status:'Available',units:1,amenities:'Kitchen · Wi-Fi · AC',image:LOCAL_IMAGES[2]},
  {id:'two',name:'Two Bedroom Apartment',size:'Size to confirm',bed:'Bed type to confirm',price:85000,status:'Available',units:1,amenities:'Kitchen · Living room · 2 baths',image:LOCAL_IMAGES[3]}
];

function load(){
  try { return JSON.parse(localStorage.getItem(KEY)) || {rooms,bookings:[],messages:[],promos:[],reviews:[],staff:[],content:{},settings:{}}; }
  catch { return {rooms,bookings:[],messages:[],promos:[],reviews:[],staff:[],content:{},settings:{}}; }
}
let data=load();

const esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const save=()=>localStorage.setItem(KEY,JSON.stringify(data));
function toast(message){
  const el=document.createElement('div');el.className='toast show';el.textContent=message;document.body.append(el);
  setTimeout(()=>el.remove(),3500);
}
function money(n){return n?'₦'+Number(n).toLocaleString('en-NG'):'Rates on request';}

function render(){
  const grid=document.getElementById('roomGrid');
  if(!grid)return;
  grid.innerHTML=data.rooms.map(r=>`
    <article class="room-card">
      <div class="room-image" style="background-image:url('${esc(r.image||LOCAL_IMAGES[0])}')"><span class="room-badge">${esc(r.status||'Available')}</span></div>
      <div class="room-body">
        <h3>${esc(r.name)}</h3>
        <div class="room-meta"><span>${esc(r.size)}</span><span>${esc(r.bed)}</span></div>
        <p class="room-amenities">${esc(r.amenities)}</p>
        <div class="room-footer"><div class="room-price"><strong>${money(r.price)}</strong><br><span>Confirm current rate</span></div><button class="room-enquire" data-room="${esc(r.id)}">Enquire <span aria-hidden="true">→</span></button></div>
      </div>
    </article>`).join('');
  grid.querySelectorAll('[data-room]').forEach(button=>button.onclick=()=>openBooking(button.dataset.room));

  if(data.content?.heading)document.querySelector('.hero h1').innerHTML=esc(data.content.heading);
  if(data.content?.offer)document.querySelector('.cta-section h2').textContent=data.content.offer;
}

function bindGallery(){
  document.querySelectorAll('.gallery-item').forEach(button=>{
    button.onclick=()=>{
      const image=button.dataset.image;
      const dialog=document.getElementById('imageDialog');
      const img=document.getElementById('dialogImage');
      if(img)img.src=image;
      if(dialog?.showModal)dialog.showModal();
    };
  });
}

function openBooking(id){
  const room=data.rooms.find(r=>r.id===id)||data.rooms[0];
  if(!room)return;
  const dialog=document.getElementById('bookingDialog');
  const content=document.getElementById('bookingDialogContent');
  content.innerHTML=`
    <form class="booking-form" id="enquiryForm">
      <h2>Enquire about ${esc(room.name)}</h2>
      <label>Full name<input name="guest" autocomplete="name" required></label>
      <label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email"></label>
      <label>Guests<select name="guests"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label>
      <label>Check-in<input name="checkin" type="date" value="${document.getElementById('checkin')?.value||''}" required></label>
      <label>Check-out<input name="checkout" type="date" value="${document.getElementById('checkout')?.value||''}" required></label>
      <label class="wide">Special requests<textarea name="message" rows="3" placeholder="Airport pickup, extra guests, breakfast, or arrival details"></textarea></label>
      <p class="booking-summary wide">This is an enquiry, not a confirmed reservation. The property will confirm availability, rate and payment arrangements.</p>
      <button class="button wide" type="submit">Send enquiry</button>
    </form>`;
  dialog?.showModal();

  document.getElementById('enquiryForm').onsubmit=event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const values=Object.fromEntries(new FormData(form).entries());
    if(values.checkout<=values.checkin){toast('Choose a check-out date after check-in.');return;}
    const booking={id:'OMA-'+Date.now().toString().slice(-7),guest:values.guest,phone:values.phone,email:values.email,room:room.name,guests:values.guests,checkin:values.checkin,checkout:values.checkout,message:values.message,status:'Pending',deposit:0,balance:0,total:Number(room.price)||0,createdAt:new Date().toISOString()};
    data.bookings.unshift(booking);
    data.messages.unshift({id:'MSG-'+Date.now(),name:values.guest,phone:values.phone,email:values.email,message:values.message||'Booking website enquiry',status:'New',createdAt:new Date().toISOString()});
    save();
    dialog.close();
    toast('Enquiry submitted. The property will confirm availability.');
  };
}

function setupDates(){
  const checkin=document.getElementById('checkin'),checkout=document.getElementById('checkout');
  if(!checkin||!checkout)return;
  const today=new Date(),tomorrow=new Date(today);tomorrow.setDate(today.getDate()+1);
  const todayText=today.toISOString().slice(0,10),tomorrowText=tomorrow.toISOString().slice(0,10);
  checkin.min=todayText;checkin.value=todayText;
  checkout.min=tomorrowText;checkout.value=tomorrowText;
  checkin.onchange=()=>{const date=new Date(checkin.value+'T12:00:00');if(!Number.isNaN(date.valueOf())){date.setDate(date.getDate()+1);const min=date.toISOString().slice(0,10);checkout.min=min;if(checkout.value<=checkin.value)checkout.value=min;}};
}

document.addEventListener('DOMContentLoaded',()=>{
  render();bindGallery();setupDates();
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  const bookingForm=document.getElementById('booking');
  bookingForm.onsubmit=event=>{event.preventDefault();const ci=document.getElementById('checkin'),co=document.getElementById('checkout');if(co.value<=ci.value){toast('Choose a check-out date after check-in.');return;}openBooking(data.rooms[0]?.id);};

  document.querySelectorAll('.dialog-close').forEach(button=>button.onclick=()=>button.closest('dialog')?.close());
  document.queryForEach=document.querySelectorAll;
});
