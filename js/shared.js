/* ══════════════════════════════════════
   WANDERLUX — shared.js
   Common functions for all pages
   ══════════════════════════════════════ */

/* ── NAV SCROLL ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() {
  document.querySelector('.nav-links')?.classList.toggle('open');
  document.querySelector('.nav-actions')?.classList.toggle('open');
}

/* ── TOAST ── */
let toastTimer;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

/* ── MODALS ── */
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOutside(e, id) { if (e.target.id === id) closeModal(id); }
function switchModal(a, b) { closeModal(a); setTimeout(() => openModal(b), 150); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open')); });

/* ── SCROLL ANIMATIONS ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});

/* ── AUTH STUBS ── */
function login()  { closeModal('loginModal');  showToast('Welcome back, traveler! ✦'); }
function signup() { closeModal('signupModal'); showToast('Account created! Welcome to Wanderlux ✦'); }

/* ── SHARED DATA (available to all pages) ── */
const WL = {
  destinations: [
    { id:1, name:"Bali, Indonesia",       tag:"Beach & Culture",   price:899,  image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", types:["beach","cultural","nature"],    highlights:["Ubud Monkey Forest","Tanah Lot Temple","Seminyak Beach"], best:"April–October",   rating:4.9, reviews:2341, desc:"Emerald rice terraces, sacred temples and world-class surf breaks await on the Island of Gods." },
    { id:2, name:"Santorini, Greece",     tag:"Romantic Escape",   price:1299, image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80", types:["beach","luxury"],               highlights:["Oia Sunset","Amoudi Bay","Wine Tasting"],                  best:"May–September",  rating:4.8, reviews:1876, desc:"Iconic blue-domed churches perched above a volcanic caldera with the most romantic sunsets on Earth." },
    { id:3, name:"Kyoto, Japan",          tag:"Cultural Heritage",  price:1499, image:"https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&q=80", types:["cultural","nature"],            highlights:["Arashiyama Bamboo","Fushimi Inari","Tea Ceremony"],        best:"Mar–May, Oct–Nov",rating:4.9, reviews:3012, desc:"A living museum of ancient temples, geisha districts and bamboo groves preserved through the centuries." },
    { id:4, name:"Patagonia, Argentina",  tag:"Wild Wilderness",    price:2199, image:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80", types:["adventure","nature"],           highlights:["Torres del Paine","Perito Moreno Glacier","W Circuit Trek"],best:"November–March", rating:4.7, reviews:892,  desc:"Untamed glaciers, granite towers and boundless Andean skies stretch endlessly to the horizon." },
    { id:5, name:"Maldives",             tag:"Luxury Paradise",    price:2899, image:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", types:["beach","luxury","wellness"],   highlights:["Overwater Villas","Coral Diving","Dolphin Cruise"],        best:"November–April", rating:5.0, reviews:1543, desc:"Overwater bungalows floating above the world's clearest turquoise lagoons in the Indian Ocean." },
    { id:6, name:"Machu Picchu, Peru",   tag:"Ancient Wonder",     price:1799, image:"https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80", types:["adventure","cultural"],        highlights:["Inca Trail Trek","Sun Gate","Huayna Picchu Hike"],         best:"May–October",    rating:4.9, reviews:2210, desc:"The sky-high Inca citadel rises above the clouds of the sacred Urubamba valley in mystical silence." },
    { id:7, name:"Safari, Kenya",        tag:"Wildlife Adventure", price:3499, image:"https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80", types:["adventure","nature","wildlife"],highlights:["Big Five Safari","Hot Air Balloon","Maasai Village"],      best:"July–October",   rating:4.8, reviews:1102, desc:"Witness the Great Migration and Africa's iconic Big Five in their natural, untamed habitat." },
    { id:8, name:"Amalfi Coast, Italy",  tag:"Mediterranean Gem",  price:1599, image:"https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80", types:["beach","cultural","luxury"],   highlights:["Positano Cliffs","Limoncello Tasting","Boat Tours"],       best:"May–September",  rating:4.8, reviews:1654, desc:"Dramatic cliffside villages cascading into the sapphire Mediterranean Sea along a UNESCO coastline." },
  ],
  packages: [
    { id:1, name:"Bali Bliss Retreat",       type:"beach",     budgetType:"mid",     days:8,  price:1499, badge:"Best Seller", image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", activities:["Surfing","Temple Tours","Spa","Rice Terraces","Cooking Class"], desc:"Immerse yourself in Balinese culture and coastal beauty.", includes:"Flights · Hotel · Daily Breakfast · Tour Guide · Airport Transfers" },
    { id:2, name:"Greek Island Hopping",     type:"beach",     budgetType:"luxury",  days:12, price:3299, badge:"Premium",     image:"https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=80", activities:["Sailing","Wine Tasting","Snorkeling","Cooking","Archaeology"],   desc:"Sail through the Aegean and discover island gems.",        includes:"Flights · Boutique Hotels · Breakfast + Dinner · Private Guide · Ferry Passes" },
    { id:3, name:"Japan Cultural Journey",   type:"cultural",  budgetType:"luxury",  days:14, price:4199, badge:"Editor's Pick",image:"https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80", activities:["Tea Ceremony","Zen Gardens","Mt. Fuji","Sumo","Ramen Tour"],     desc:"From neon Tokyo to timeless Kyoto — the complete Japan.", includes:"Flights · Ryokan + City Hotels · JR Pass · Expert Guide · Cultural Experiences" },
    { id:4, name:"Patagonia Expedition",     type:"adventure", budgetType:"luxury",  days:10, price:3799, badge:"Adventure",   image:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80", activities:["Glacier Trekking","Kayaking","Rock Climbing","Wildlife","Camping"], desc:"Push your limits in the world's most dramatic wilderness.", includes:"Flights · Lodges · All Meals · Expert Guides · Gear Rental" },
    { id:5, name:"Maldives Luxury Escape",   type:"beach",     budgetType:"ultra",   days:7,  price:5999, badge:"Luxury",      image:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", activities:["Private Snorkeling","Spa","Sunset Cruise","Dive Lessons","Gourmet Dining"], desc:"Ultimate luxury in the Indian Ocean.", includes:"Business Class · Overwater Villa · All-Inclusive · Seaplane Transfer · Butler Service" },
    { id:6, name:"Inca Trail Adventure",     type:"adventure", budgetType:"mid",     days:9,  price:2299, badge:"Popular",     image:"https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&q=80", activities:["Inca Trail Hike","Machu Picchu","Sacred Valley","Cusco Tour","Peruvian Cuisine"], desc:"Follow ancient pathways to a wonder of the world.", includes:"Flights · Lodges + Camping · Meals on Trek · Local Guide · Train Tickets" },
    { id:7, name:"Kenya Wildlife Safari",    type:"nature",    budgetType:"luxury",  days:10, price:4599, badge:"Wildlife",    image:"https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80", activities:["Big 5 Safari","Balloon Ride","Maasai Village","Bird Watching","Bush Dinner"], desc:"Witness the greatest wildlife spectacle on Earth.", includes:"Flights · Luxury Tented Camps · Full Board · Safari Jeep · Guide" },
    { id:8, name:"Thailand Discovery",       type:"cultural",  budgetType:"budget",  days:10, price:899,  badge:"Budget Pick", image:"https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80", activities:["Temple Tours","Street Food","Island Hopping","Muay Thai","Cooking"], desc:"Culture, temples and tropical beaches on a budget.", includes:"Flights · Guesthouses · Breakfast · Travel Passes" },
    { id:9, name:"Iceland Northern Lights",  type:"nature",    budgetType:"mid",     days:8,  price:2599, badge:"Seasonal",    image:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80", activities:["Northern Lights","Geysers","Waterfalls","Whale Watching","Blue Lagoon"], desc:"Chase the aurora across Iceland's volcanic landscapes.", includes:"Flights · Hotels · Breakfast · Guided Tours · Northern Lights Hunt" },
  ],
  reviews: [
    { name:"Sarah M.",  dest:"Bali, Indonesia",       rating:5, text:"Wanderlux made our honeymoon absolutely perfect. The AI itinerary was spot on — we found a hidden waterfall we'd never have discovered alone.", date:"March 2024" },
    { name:"James K.",  dest:"Kyoto, Japan",          rating:5, text:"The cultural journey package exceeded every expectation. Our guide was extraordinary and the ryokan experiences were once-in-a-lifetime.", date:"February 2024" },
    { name:"Priya R.",  dest:"Maldives",              rating:5, text:"Pure magic. The overwater villa was breathtaking, service was flawless. 10/10 would absolutely return.", date:"January 2024" },
    { name:"Carlos D.", dest:"Patagonia, Argentina",  rating:5, text:"The expedition was challenging in the best way. Professional guides, pristine nature, and memories I'll carry forever.", date:"December 2023" },
    { name:"Emma L.",   dest:"Santorini, Greece",     rating:4, text:"Stunning location and great service. The island hopping extension the AI suggested was the highlight of our trip.", date:"October 2023" },
    { name:"Amir T.",   dest:"Machu Picchu, Peru",    rating:5, text:"The Inca Trail was physically demanding but spiritually rewarding. Truly life-changing. Best decision I ever made.", date:"September 2023" },
    { name:"Lily W.",   dest:"Kenya Safari",          rating:5, text:"Seeing lions, elephants and the Great Migration up close was beyond any words. Wanderlux handled every detail perfectly.", date:"August 2023" },
    { name:"Raj P.",    dest:"Amalfi Coast, Italy",   rating:5, text:"The cliffside villages are just as magical in person. The private boat tour Wanderlux arranged was the highlight.", date:"July 2023" },
  ]
};
