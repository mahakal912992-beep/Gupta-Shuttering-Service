// ============ LOADER ============
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 600);
});

// ============ HEADER SCROLL ============
window.addEventListener('scroll', () => {
  const h = document.getElementById('mainHeader');
  h.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 300);
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => { if(window.scrollY >= s.offsetTop - 120) current = s.id; });
  document.querySelectorAll('nav a[href^="#"]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#'+current);
  });
});

// ============ MOBILE MENU ============
function toggleMenu() {
  document.getElementById('mainNav').classList.toggle('open');
}
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('mainNav').classList.remove('open');
}));

// ============ PARTICLES ============
(function() {
  const p = document.getElementById('particles');
  for(let i=0;i<20;i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `left:${Math.random()*100}%;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px;animation-duration:${8+Math.random()*15}s;animation-delay:${-Math.random()*15}s;opacity:${0.1+Math.random()*0.3}`;
    p.appendChild(el);
  }
})();

// ============ REVEAL ============
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ============ WHATSAPP ============
function sendWhatsApp() {
  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const msg = document.getElementById('cf-msg').value.trim();
  if(!name||!msg){alert('Please fill your name and message.');return;}
  const text = `Hello Gupta Shuttering Service Centre,%0AName: ${name}%0APhone: ${phone}%0AMessage: ${msg}`;
  window.open(`https://wa.me/919129704669?text=${text}`,'_blank');
}

// ============ LANGUAGE ============
let currentLang = 'en';
function toggleLang() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  document.getElementById('langLabel').textContent = currentLang === 'en' ? 'हिंदी' : 'English';
  document.getElementById('langIcon').textContent = currentLang === 'en' ? '🇮🇳' : '🇬🇧';
  document.querySelectorAll('[data-lang-'+currentLang+']').forEach(el => {
    const val = el.getAttribute('data-lang-'+currentLang);
    if(val) {
      if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
      else el.textContent = val;
    }
  });
}

// ============ ADMIN ============
const ADMIN_USERS = ['mahakal912992@gmail.com', '9129704669'];
const ADMIN_PASS = 'Neeraj@1234567890987654321';
let adminActive = false;
let originalTexts = {};

function toggleAdmin() {
  document.getElementById('adminPanel').classList.toggle('open');
}
function adminLogin() {
  const user = document.getElementById('adminUser').value.trim();
  const pass = document.getElementById('adminPass').value;
  if(ADMIN_USERS.includes(user) && pass === ADMIN_PASS) {
    document.getElementById('adminPanel').classList.add('admin-logged-in');
    document.getElementById('apError').style.display = 'none';
    enableEditMode();
  } else {
    document.getElementById('apError').style.display = 'block';
  }
}
function enableEditMode() {
  adminActive = true;
  document.body.classList.add('admin-mode');
  document.querySelectorAll('[data-editable]').forEach(el => {
    el.setAttribute('contenteditable','true');
    const key = el.getAttribute('data-editable');
    if(!originalTexts[key]) originalTexts[key] = el.innerHTML;
  });
  // Add in-place image change overlays to ALL images with id
  document.querySelectorAll('img[id]').forEach(img => {
    if(!img.parentElement.querySelector('.admin-img-overlay')) {
      addImgOverlay(img);
    }
  });
}
function addImgOverlay(img) {
  const wrap = img.parentElement;
  const posStyle = getComputedStyle(wrap).position;
  if(posStyle === 'static') wrap.style.position = 'relative';
  const overlay = document.createElement('button');
  overlay.className = 'admin-img-overlay';
  overlay.innerHTML = '📷 Change Image';
  overlay.onclick = function(e) {
    e.stopPropagation();
    targetImgId = img.id || null;
    targetImgEl = img;
    document.getElementById('imgUploadInput').click();
  };
  wrap.appendChild(overlay);
}
function adminLogout() {
  adminActive = false;
  document.body.classList.remove('admin-mode');
  document.querySelectorAll('[data-editable]').forEach(el => {
    el.setAttribute('contenteditable','false');
  });
  document.getElementById('adminPanel').classList.remove('open','admin-logged-in');
  document.getElementById('adminPass').value = '';
  document.getElementById('adminUser').value = '';
  // Remove overlays
  document.querySelectorAll('.admin-img-overlay').forEach(el => el.remove());
}
function saveAllEdits() {
  const edits = {};
  document.querySelectorAll('[data-editable]').forEach(el => {
    edits[el.getAttribute('data-editable')] = el.innerHTML;
  });
  localStorage.setItem('gssc_edits', JSON.stringify(edits));
  const imgData = {};
  document.querySelectorAll('img[id]').forEach(img => {
    if(img.id) imgData[img.id] = img.src;
  });
  localStorage.setItem('gssc_images', JSON.stringify(imgData));
  showSaveToast();
}
function resetAllEdits() {
  if(!confirm('Reset ALL changes to original? This cannot be undone.')) return;
  localStorage.removeItem('gssc_edits');
  localStorage.removeItem('gssc_images');
  localStorage.removeItem('gssc_products');
  localStorage.removeItem('gssc_services');
  localStorage.removeItem('gssc_deliveries');
  localStorage.removeItem('gssc_pricing');
  localStorage.removeItem('gssc_testimonials');
  location.reload();
}
function showSaveToast() {
  const t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#27ae60;color:#fff;padding:12px 28px;border-radius:10px;font-size:14px;font-weight:600;z-index:9999;box-shadow:0 4px 20px rgba(0,0,0,0.3)';
  t.textContent = '✅ All changes saved!';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// Load saved edits on page load
(function loadSavedEdits() {
  try {
    const edits = JSON.parse(localStorage.getItem('gssc_edits') || '{}');
    Object.keys(edits).forEach(key => {
      const el = document.querySelector('[data-editable="'+key+'"]');
      if(el) el.innerHTML = edits[key];
    });
    const imgs = JSON.parse(localStorage.getItem('gssc_images') || '{}');
    Object.keys(imgs).forEach(id => {
      const el = document.getElementById(id);
      if(el) { el.src = imgs[id]; el.style.display = 'block'; }
    });
  } catch(e) {}
})();

// ============ IMAGE MANAGER ============
const IMG_SLOTS = [
  {id:'img-logo', label:'Logo (Header)'},
  {id:'img-banner', label:'Banner (Hero Background)'},
  {id:'img-about', label:'About Section Image'},
  {id:'img-ply', label:'Product: Plywood (Ply)'},
  {id:'img-patri', label:'Product: Patri (Wooden Planks)'},
  {id:'img-patra', label:'Product: Shuttering Plates (Patra)'},
  {id:'img-patra2', label:'Product: Concrete Shuttering Ply'},
  {id:'img-balla', label:'Product: Bamboo Poles (Balla)'},
  {id:'img-farma', label:'Product: Farma (Formwork)'},
  {id:'img-delperson', label:'Delivery: Person'},
  {id:'img-delvehicle', label:'Delivery: Vehicle'},
  {id:'pc-img-ply', label:'Pricing: Plywood Card Image'},
  {id:'pc-img-patra', label:'Pricing: Shuttering Plates Card Image'},
  {id:'pc-img-balla', label:'Pricing: Bamboo/Balla Card Image'},
  {id:'pc-img-farma', label:'Pricing: Farma/Scaffolding Card Image'},
];
let targetImgId = null;
let targetImgEl = null;

function openImgMgr() {
  const container = document.getElementById('imgSlots');
  container.innerHTML = '';
  IMG_SLOTS.forEach(slot => {
    const el = document.getElementById(slot.id);
    if(!el) return;
    el.style.display = 'block';
    const div = document.createElement('div');
    div.className = 'img-slot';
    div.innerHTML = `<img src="${el.src}" alt="${slot.label}"><div class="is-label">${slot.label}</div><button class="is-btn" onclick="triggerImgUpload('${slot.id}')">Change Image</button>`;
    container.appendChild(div);
  });
  document.getElementById('imgMgrOverlay').classList.add('open');
}
function closeImgMgr() {
  document.getElementById('imgMgrOverlay').classList.remove('open');
}
function triggerImgUpload(id) {
  targetImgId = id;
  targetImgEl = document.getElementById(id);
  document.getElementById('imgUploadInput').click();
}
function handleImgUpload(e) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    // Update target element
    if(targetImgEl) {
      targetImgEl.src = ev.target.result;
    } else if(targetImgId) {
      const el = document.getElementById(targetImgId);
      if(el) el.src = ev.target.result;
    }
    // Force show if hidden (e.g. pc-img elements with onerror)
    if(targetImgEl) targetImgEl.style.display = 'block';
    // Auto-save image to localStorage
    const imgData = JSON.parse(localStorage.getItem('gssc_images') || '{}');
    const key = targetImgId || (targetImgEl && targetImgEl.id) || null;
    if(key) imgData[key] = ev.target.result;
    localStorage.setItem('gssc_images', JSON.stringify(imgData));
    // Refresh modal thumbnails if open
    if(targetImgId) {
      const slots = document.querySelectorAll('#imgSlots .img-slot');
      slots.forEach(s => {
        const btn = s.querySelector('.is-btn');
        if(btn && btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(targetImgId)) {
          s.querySelector('img').src = ev.target.result;
        }
      });
    }
    showSaveToast();
    targetImgId = null;
    targetImgEl = null;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}

// ============ ADD ITEM MODAL ============
let currentItemType = null;
let selectedImage = null;
let customUploadedSrc = null;

function openAddItemModal(type) {
  currentItemType = type;
  selectedImage = null;
  customUploadedSrc = null;
  
  document.getElementById('productForm').style.display = 'none';
  document.getElementById('serviceForm').style.display = 'none';
  document.getElementById('deliveryForm').style.display = 'none';
  document.getElementById('pricingForm').style.display = 'none';
  document.getElementById('testimonialForm').style.display = 'none';
  
  const titles = {
    product: 'Add New Product',
    service: 'Add New Service',
    delivery: 'Add Delivery Info',
    pricing: 'Add Pricing Plan',
    testimonial: 'Add Customer Review'
  };
  
  document.getElementById('maiTitle').textContent = titles[type];
  
  if(type === 'product') {
    document.getElementById('productForm').style.display = 'block';
    loadImagePicker('prodImgGrid');
  } else if(type === 'service') {
    document.getElementById('serviceForm').style.display = 'block';
  } else if(type === 'delivery') {
    document.getElementById('deliveryForm').style.display = 'block';
    loadImagePicker('delImgGrid');
  } else if(type === 'pricing') {
    document.getElementById('pricingForm').style.display = 'block';
    loadImagePicker('priceImgGrid');
  } else if(type === 'testimonial') {
    document.getElementById('testimonialForm').style.display = 'block';
  }
  
  document.getElementById('modalAddItem').classList.add('open');
}

function closeAddItemModal() {
  document.getElementById('modalAddItem').classList.remove('open');
  selectedImage = null;
  customUploadedSrc = null;
  currentItemType = null;
  document.querySelectorAll('.mai-input, .mai-textarea').forEach(el => el.value = '');
  document.querySelectorAll('.mai-img-option').forEach(el => el.classList.remove('selected'));
}

function loadImagePicker(gridId) {
  const grid = document.getElementById(gridId);
  const imageList = ['ply','patri','patra','patra2','balla','farma','banner','delperson','delvehicle','logo','pc-img-ply','pc-img-patra','pc-img-balla','pc-img-farma'];
  
  grid.innerHTML = `<div class="mai-upload-custom">
    <label style="display:block;color:#999;font-size:11px;margin-bottom:6px;font-weight:600">📤 Upload Custom Image</label>
    <input type="file" accept="image/*" onchange="handleCustomImgUpload(event,'${gridId}')" style="color:#aaa;font-size:12px;width:100%;background:rgba(255,255,255,0.05);border:1px dashed rgba(212,160,23,0.4);border-radius:8px;padding:6px">
    <div id="customImgPreview_${gridId}" style="margin-top:6px;display:none"><img id="customImgThumb_${gridId}" style="width:80px;height:60px;object-fit:cover;border-radius:6px;border:2px solid var(--primary)"><span style="color:#27ae60;font-size:11px;margin-left:8px">✅ Custom image selected</span></div>
    <hr style="border:none;border-top:1px solid rgba(255,255,255,0.06);margin:10px 0">
    <label style="display:block;color:#999;font-size:11px;margin-bottom:6px;font-weight:600">Or choose from existing images:</label>
  </div>`;
  
  imageList.forEach(imgName => {
    // Support both img-NAME and direct id (for pc-img-* etc)
    const el = document.getElementById(imgName.startsWith('pc-img-') ? imgName : 'img-' + imgName);
    if(!el) return;
    const div = document.createElement('div');
    div.className = 'mai-img-option';
    div.innerHTML = `<img src="${el.src}" alt="${imgName}">`;
    div.onclick = () => {
      document.querySelectorAll('#' + gridId + ' .mai-img-option').forEach(o => o.classList.remove('selected'));
      div.classList.add('selected');
      selectedImage = {name: imgName, src: el.src, imgEl: el};
      customUploadedSrc = null;
      // Hide custom preview
      const prev = document.getElementById('customImgPreview_' + gridId);
      if(prev) prev.style.display = 'none';
    };
    grid.appendChild(div);
  });
}

function handleCustomImgUpload(e, gridId) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    customUploadedSrc = ev.target.result;
    selectedImage = null;
    // Deselect all picker options
    document.querySelectorAll('#' + gridId + ' .mai-img-option').forEach(o => o.classList.remove('selected'));
    // Show preview
    const prev = document.getElementById('customImgPreview_' + gridId);
    const thumb = document.getElementById('customImgThumb_' + gridId);
    if(prev && thumb) {
      thumb.src = ev.target.result;
      prev.style.display = 'flex';
      prev.style.alignItems = 'center';
    }
  };
  reader.readAsDataURL(file);
}

function getSelectedImageSrc() {
  if(customUploadedSrc) return {src: customUploadedSrc, name: 'custom'};
  if(selectedImage) return selectedImage;
  return null;
}

function saveNewItem() {
  if(currentItemType === 'product') saveNewProduct();
  else if(currentItemType === 'service') saveNewService();
  else if(currentItemType === 'delivery') saveNewDelivery();
  else if(currentItemType === 'pricing') saveNewPricing();
  else if(currentItemType === 'testimonial') saveNewTestimonial();
}

function saveNewProduct() {
  const name = document.getElementById('prod-name').value.trim();
  const desc = document.getElementById('prod-desc').value.trim();
  const tag = document.getElementById('prod-tag').value.trim() || 'Available on Rent';
  if(!name || !desc) { alert('Fill all fields'); return; }
  const img = getSelectedImageSrc();
  if(!img) { alert('Select or upload an image'); return; }
  
  let products = JSON.parse(localStorage.getItem('gssc_products') || '[]');
  const item = { id: 'prod-' + Date.now(), name, desc, tag, img };
  products.push(item);
  localStorage.setItem('gssc_products', JSON.stringify(products));
  appendProduct(item);
  closeAddItemModal();
  showSaveToast();
}

function saveNewService() {
  const name = document.getElementById('svc-name').value.trim();
  const icon = document.getElementById('svc-icon').value.trim();
  const desc = document.getElementById('svc-desc').value.trim();
  if(!name || !desc) { alert('Fill all fields'); return; }
  
  let services = JSON.parse(localStorage.getItem('gssc_services') || '[]');
  const item = { id: 'svc-' + Date.now(), name, icon: icon || '⚙️', desc };
  services.push(item);
  localStorage.setItem('gssc_services', JSON.stringify(services));
  appendService(item);
  closeAddItemModal();
  showSaveToast();
}

function saveNewDelivery() {
  const title = document.getElementById('del-title').value.trim();
  const desc = document.getElementById('del-desc').value.trim();
  if(!title || !desc) { alert('Fill all fields'); return; }
  const img = getSelectedImageSrc();
  if(!img) { alert('Select or upload an image'); return; }
  
  let deliveries = JSON.parse(localStorage.getItem('gssc_deliveries') || '[]');
  const item = { id: 'del-' + Date.now(), title, desc, img };
  deliveries.push(item);
  localStorage.setItem('gssc_deliveries', JSON.stringify(deliveries));
  appendDelivery(item);
  closeAddItemModal();
  showSaveToast();
}

function saveNewPricing() {
  const name = document.getElementById('price-name').value.trim();
  const icon = document.getElementById('price-icon').value.trim();
  const unit = document.getElementById('price-unit').value.trim();
  const amount = document.getElementById('price-amount').value.trim();
  const unitLabel = document.getElementById('price-unit-label').value.trim();
  const details = document.getElementById('price-details').value.trim().split(',').map(d => d.trim()).filter(d => d);
  
  if(!name || !amount || !unit) { alert('Fill required fields'); return; }
  const img = getSelectedImageSrc();
  if(!img) { alert('Select or upload an image'); return; }
  
  let pricing = JSON.parse(localStorage.getItem('gssc_pricing') || '[]');
  const item = { id: 'price-' + Date.now(), name, icon: icon || '💰', unit, amount, unitLabel: unitLabel || '/day', details, img };
  pricing.push(item);
  localStorage.setItem('gssc_pricing', JSON.stringify(pricing));
  appendPricing(item);
  closeAddItemModal();
  showSaveToast();
}

function saveNewTestimonial() {
  const text = document.getElementById('test-text').value.trim();
  const name = document.getElementById('test-name').value.trim();
  const role = document.getElementById('test-role').value.trim();
  const rating = document.getElementById('test-rating').value;
  
  if(!text || !name || !role) { alert('Fill all fields'); return; }
  
  let testimonials = JSON.parse(localStorage.getItem('gssc_testimonials') || '[]');
  const item = { id: 'test-' + Date.now(), text, name, role, rating };
  testimonials.push(item);
  localStorage.setItem('gssc_testimonials', JSON.stringify(testimonials));
  appendTestimonial(item);
  closeAddItemModal();
  showSaveToast();
}

// ============ DELETE ITEM ============
function deleteItem(type, id) {
  if(!confirm('Delete this item?')) return;
  const keyMap = {product:'gssc_products', service:'gssc_services', delivery:'gssc_deliveries', pricing:'gssc_pricing', testimonial:'gssc_testimonials'};
  const key = keyMap[type];
  let arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr = arr.filter(x => x.id !== id);
  localStorage.setItem(key, JSON.stringify(arr));
  const el = document.getElementById(id);
  if(el) el.remove();
  showSaveToast();
}

// ============ APPEND FUNCTIONS (add to existing grid, not replace) ============
function appendProduct(p) {
  const grid = document.getElementById('productsGrid');
  const div = document.createElement('div');
  div.className = 'product-card reveal visible';
  div.id = p.id;
  div.innerHTML = `
    <button class="admin-delete-btn" onclick="deleteItem('product','${p.id}')">✕</button>
    <img src="${p.img.src}" alt="${p.name}" class="product-img-full">
    <div class="product-body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <span class="product-tag">${p.tag || 'Available on Rent'}</span>
    </div>`;
  grid.appendChild(div);
}

function appendService(s) {
  const grid = document.getElementById('servicesGrid');
  const div = document.createElement('div');
  div.className = 'service-card reveal visible';
  div.id = s.id;
  div.innerHTML = `
    <button class="admin-delete-btn" onclick="deleteItem('service','${s.id}')">✕</button>
    <span class="sc-icon">${s.icon}</span>
    <h3>${s.name}</h3>
    <p>${s.desc}</p>`;
  grid.appendChild(div);
}

function appendDelivery(d) {
  const grid = document.getElementById('deliveryGrid');
  const div = document.createElement('div');
  div.className = 'delivery-card reveal visible';
  div.id = d.id;
  div.innerHTML = `
    <button class="admin-delete-btn" onclick="deleteItem('delivery','${d.id}')">✕</button>
    <img src="${d.img.src}" alt="${d.title}" style="width:100%;height:auto;display:block;">
    <div class="delivery-card-body">
      <h3>${d.title}</h3>
      <p>${d.desc}</p>
    </div>`;
  grid.appendChild(div);
}

function appendPricing(p) {
  const grid = document.getElementById('pricingGrid');
  const div = document.createElement('div');
  div.className = 'price-card reveal visible';
  div.id = p.id;
  div.innerHTML = `
    <button class="admin-delete-btn" onclick="deleteItem('pricing','${p.id}')">✕</button>
    <div class="pc-icon">${p.icon}</div>
    <img src="${p.img.src}" alt="${p.name}" class="pc-img">
    <h3>${p.name}</h3>
    <p class="pc-use">${p.unit}</p>
    <div class="pc-price">${p.amount} <small>${p.unitLabel}</small></div>
    <ul class="pc-detail">
      ${p.details.map(d => `<li>${d}</li>`).join('')}
    </ul>
    <a href="#contact" class="btn btn-outline" style="color:var(--dark);border-color:rgba(0,0,0,0.15)">Book Now</a>`;
  grid.appendChild(div);
}

function appendTestimonial(t) {
  const grid = document.getElementById('testimonialsGrid');
  const initials = t.name.split(' ').map(n => n[0]).join('');
  const div = document.createElement('div');
  div.className = 'testimonial-card reveal visible';
  div.id = t.id;
  div.innerHTML = `
    <button class="admin-delete-btn" onclick="deleteItem('testimonial','${t.id}')">✕</button>
    <div class="tc-stars">${t.rating}</div>
    <p class="tc-text">"${t.text}"</p>
    <div class="tc-author">
      <div class="tc-avatar">${initials}</div>
      <div>
        <div class="tc-name">${t.name}</div>
        <div class="tc-role">${t.role}</div>
      </div>
    </div>`;
  grid.appendChild(div);
}

// ============ LOAD ALL SAVED ITEMS ON PAGE LOAD ============
(function loadAllSavedItems() {
  try {
    const products = JSON.parse(localStorage.getItem('gssc_products') || '[]');
    products.forEach(p => appendProduct(p));
    
    const services = JSON.parse(localStorage.getItem('gssc_services') || '[]');
    services.forEach(s => appendService(s));
    
    const deliveries = JSON.parse(localStorage.getItem('gssc_deliveries') || '[]');
    deliveries.forEach(d => appendDelivery(d));
    
    const pricing = JSON.parse(localStorage.getItem('gssc_pricing') || '[]');
    pricing.forEach(p => appendPricing(p));
    
    const testimonials = JSON.parse(localStorage.getItem('gssc_testimonials') || '[]');
    testimonials.forEach(t => appendTestimonial(t));
  } catch(e) { console.error('Load error:', e); }
})();