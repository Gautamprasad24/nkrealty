/**
 * property-modal.js
 * NK Realty Consultants — Property Detail Modal
 * ─────────────────────────────────────────────
 * Depends on: GSAP (gsap + gsap.fromTo), FontAwesome
 * Expects:    PROPERTIES array defined globally in the host page
 * Exposes:    window.openPropertyModal(id)
 */

(function () {

  // ── INJECT HTML ──────────────────────────────────────────────────
  document.body.insertAdjacentHTML('beforeend', `
  <div id="prop-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title-el">

    <div id="prop-modal">

      <!-- Close -->
      <button id="prop-modal-close" aria-label="Close modal">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <!-- LEFT: Image Slider -->
      <div id="prop-modal-left">
        <div id="prop-slider-track"></div>
        <button class="slider-arrow" id="slider-prev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
        <button class="slider-arrow" id="slider-next" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
        <div id="slider-dots"></div>
        <div id="modal-img-badges">
          <span id="modal-badge-purpose"></span>
          <span id="modal-badge-type"></span>
          <span id="modal-badge-category"></span>
        </div>
      </div>

      <!-- RIGHT: Details -->
      <div id="prop-modal-right">
        <div id="modal-details-inner">
          <p id="modal-developer"><i class="fa-solid fa-hard-hat"></i><span></span></p>
          <h2 id="modal-title-el"></h2>
          <p id="modal-location"><i class="fa-solid fa-location-dot"></i><span></span></p>

          <div id="modal-price-block">
            <div>
              <div id="modal-price-amount"></div>
              <div id="modal-price-sub"></div>
            </div>
            <div id="modal-price-meta">
              <span id="modal-config"><i class="fa-solid fa-bed"></i><span></span></span>
              <span id="modal-area"><i class="fa-solid fa-ruler-combined"></i><span></span></span>
            </div>
          </div>

          <div id="modal-tags"></div>

          <div class="modal-section-label">About this Property</div>
          <p id="modal-description"></p>

          <div class="modal-section-label">Amenities</div>
          <div id="modal-amenities"></div>

          <div id="modal-cta">
            <button id="modal-btn-call"><i class="fa-solid fa-phone"></i> Call Agent</button>
            <button id="modal-btn-whatsapp"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>
            <button id="modal-btn-enquire"><i class="fa-solid fa-paper-plane"></i> Enquire</button>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Mini Enquiry Form inside modal (hidden by default) -->
  <div id="modal-enquiry-panel">
    <button id="modal-enquiry-close" aria-label="Close enquiry"><i class="fa-solid fa-xmark"></i></button>
    <div style="font-size:.66rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#b76e79;margin-bottom:6px;">
      <i class="fa-solid fa-circle-dot fa-xs"></i> &nbsp;Property Enquiry
    </div>
    <h3 id="modal-enquiry-title" style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;color:#0e0e1a;margin-bottom:18px;"></h3>
    <form id="modal-enquiry-form" style="display:flex;flex-direction:column;gap:10px;" onsubmit="return false">
      <input type="text"  id="meq-name"  placeholder="Your Name"      required style="border:1.5px solid #e8e0d5;border-radius:9px;padding:10px 13px;font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .2s;width:100%;">
      <input type="tel"   id="meq-phone" placeholder="Phone Number"   required style="border:1.5px solid #e8e0d5;border-radius:9px;padding:10px 13px;font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .2s;width:100%;">
      <input type="email" id="meq-email" placeholder="Email Address"          style="border:1.5px solid #e8e0d5;border-radius:9px;padding:10px 13px;font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .2s;width:100%;">
      <textarea id="meq-msg" placeholder="Message (optional)" rows="3" style="border:1.5px solid #e8e0d5;border-radius:9px;padding:10px 13px;font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;resize:none;width:100%;"></textarea>
      <button type="submit" id="meq-submit" style="padding:11px;border-radius:9px;background:#b76e79;color:white;border:none;font-family:'DM Sans',sans-serif;font-size:.86rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:background .2s;">
        <i class="fa-solid fa-paper-plane fa-xs"></i> Send Enquiry
      </button>
    </form>
    <div id="meq-success" style="display:none;text-align:center;padding:20px 0;">
      <i class="fa-solid fa-circle-check" style="font-size:2.2rem;color:#b76e79;margin-bottom:10px;display:block;"></i>
      <p style="font-size:.9rem;color:#555;">Thank you! We'll be in touch shortly.</p>
    </div>
  </div>
  `);

  // ── INJECT STYLES ────────────────────────────────────────────────
  const css = `
  /* ── OVERLAY ── */
  #prop-modal-overlay {
    position:fixed; inset:0; z-index:8000;
    background:rgba(14,14,26,.7); backdrop-filter:blur(6px);
    display:flex; align-items:center; justify-content:center; padding:20px;
    opacity:0; pointer-events:none; transition:opacity .3s ease;
  }
  #prop-modal-overlay.open { opacity:1; pointer-events:all; }

  /* ── MODAL BOX ── */
  #prop-modal {
    background:#faf8f6; border-radius:20px;
    display:grid; grid-template-columns:1fr 1fr;
    max-width:1020px; width:100%;
    height:88vh; max-height:700px;
    position:relative;
    transform:translateY(28px) scale(.97);
    transition:transform .4s cubic-bezier(.34,1.56,.64,1);
    box-shadow:0 32px 80px rgba(14,14,26,.28);
    overflow:hidden;
  }
  #prop-modal-overlay.open #prop-modal { transform:translateY(0) scale(1); }

  /* ── CLOSE BUTTON ── */
  #prop-modal-close {
    position:absolute; top:14px; right:14px; z-index:10;
    width:36px; height:36px; border-radius:50%;
    background:white; border:none; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    font-size:14px; color:#0e0e1a;
    box-shadow:0 2px 10px rgba(0,0,0,.15);
    transition:background .2s,transform .2s;
  }
  #prop-modal-close:hover { background:#b76e79; color:white; transform:rotate(90deg); }

  /* ── LEFT: SLIDER ── */
  #prop-modal-left {
    position:relative; overflow:hidden;
    background:#e8e0d5;
    height:100%;
  }
 #prop-slider-track {
  display: flex;
  height: 100%;
  transition: transform .45s cubic-bezier(.4,0,.2,1);
  width: 100%;          /* ← ADD THIS */
  will-change: transform; /* ← ADD THIS (prevents subpixel bleed) */
}
.prop-slide {
  min-width: 100%;
  height: 100%;
  flex-shrink: 0;
  width: 100%;          /* ← ADD THIS */
  overflow: hidden;     /* ← ADD THIS */
}
  .prop-slide img { width:100%; height:100%; object-fit:cover; display:block; }

  /* ARROWS */
  .slider-arrow {
    position:absolute; top:50%; transform:translateY(-50%);
    width:38px; height:38px; border-radius:50%;
    background:rgba(255,255,255,.92); border:none; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    font-size:13px; color:#1a1a2e;
    box-shadow:0 2px 8px rgba(0,0,0,.15);
    transition:background .2s; z-index:5;
  }
  .slider-arrow:hover { background:#b76e79; color:white; }
  #slider-prev { left:12px; }
  #slider-next { right:12px; }

  /* DOTS */
  #slider-dots {
    position:absolute; bottom:68px; left:50%;
    transform:translateX(-50%);
    display:flex; gap:6px; z-index:5;
  }
  .slider-dot {
    width:7px; height:7px; border-radius:50%;
    background:rgba(255,255,255,.5); cursor:pointer;
    transition:background .2s,transform .2s;
  }
  .slider-dot.active { background:white; transform:scale(1.3); }

  /* BADGES */
  #modal-img-badges {
    position:absolute; bottom:14px; left:14px;
    display:flex; gap:6px; flex-wrap:wrap; z-index:5;
  }
  #modal-img-badges span {
    padding:4px 12px; border-radius:50px;
    font-size:.66rem; font-weight:700;
    text-transform:uppercase; letter-spacing:.05em;
    display:flex; align-items:center; gap:4px;
  }
  #modal-badge-purpose.b-buy  { background:#1a1a2e; color:white; }
  #modal-badge-purpose.b-rent { background:#2d6a4f; color:white; }
  #modal-badge-purpose.b-sell { background:#b76e79; color:white; }
  #modal-badge-type.b-res  { background:rgba(255,255,255,.92); color:#5e4b8b; }
  #modal-badge-type.b-comm { background:rgba(255,255,255,.92); color:#1a6b5a; }
  #modal-badge-category.show { background:#c9a84c; color:white; }

  /* ── RIGHT: DETAILS ── */
  #prop-modal-right {
    overflow-y:scroll;
    height:100%;
    -webkit-overflow-scrolling:touch;
  }
  #prop-modal-right::-webkit-scrollbar { width:4px; }
  #prop-modal-right::-webkit-scrollbar-thumb { background:#e8e0d5; border-radius:2px; }
  #modal-details-inner { padding:28px 28px 32px; }

  #modal-developer {
    font-size:.72rem; font-weight:600; color:#b76e79;
    text-transform:uppercase; letter-spacing:.1em;
    display:flex; align-items:center; gap:7px; margin-bottom:6px;
  }
  #modal-developer i { font-size:.7rem; }

  #modal-title-el {
    font-family:'Cormorant Garamond',serif;
    font-size:1.7rem; font-weight:700; line-height:1.15;
    color:#0e0e1a; margin-bottom:6px;
  }
  #modal-location {
    font-size:.82rem; color:#7a7a8a;
    display:flex; align-items:center; gap:5px; margin-bottom:18px;
  }
  #modal-location i { color:#b76e79; font-size:.76rem; }

  /* PRICE BLOCK */
  #modal-price-block {
    background:white; border-radius:12px; border:1px solid #e8e0d5;
    padding:14px 18px; display:flex; justify-content:space-between;
    align-items:center; margin-bottom:16px;
  }
  #modal-price-amount {
    font-family:'Cormorant Garamond',serif;
    font-size:1.6rem; font-weight:700; color:#b76e79; line-height:1;
  }
  #modal-price-sub { font-size:.74rem; color:#7a7a8a; margin-top:3px; }
  #modal-price-meta { display:flex; flex-direction:column; gap:5px; text-align:right; }
  #modal-price-meta span { font-size:.8rem; color:#7a7a8a; display:flex; align-items:center; gap:5px; justify-content:flex-end; }
  #modal-price-meta i { color:#b76e79; font-size:.72rem; }

  /* TAGS */
  #modal-tags { display:flex; flex-wrap:wrap; gap:7px; margin-bottom:20px; }
  .modal-tag {
    padding:5px 13px; border-radius:50px; font-size:.74rem; font-weight:600;
    display:flex; align-items:center; gap:5px;
  }
  .modal-tag-res   { background:#ede9f7; color:#5e4b8b; }
  .modal-tag-comm  { background:#e9f5f2; color:#1a6b5a; }
  .modal-tag-buy   { background:#eaeaf5; color:#1a1a2e; }
  .modal-tag-sell  { background:#f5e8ea; color:#b76e79; }
  .modal-tag-rent  { background:#e9f5ee; color:#2d6a4f; }
  .modal-tag-new   { background:#fff5e0; color:#b07800; }
  .modal-tag-old   { background:#f0ede8; color:#7a7a8a; }
  .modal-tag-area  { background:#f5f5f5; color:#555; }
  .modal-tag-dev   { background:#f5f5f5; color:#555; }

  /* SECTION LABELS */
  .modal-section-label {
    font-size:.67rem; font-weight:700; letter-spacing:.12em;
    text-transform:uppercase; color:#7a7a8a; margin-bottom:10px;
    display:flex; align-items:center; gap:8px;
  }
  .modal-section-label::after { content:''; flex:1; height:1px; background:#e8e0d5; }

  #modal-description { font-size:.87rem; color:#555; line-height:1.75; margin-bottom:20px; }

  /* AMENITIES */
  #modal-amenities {
    display:grid; grid-template-columns:repeat(3,1fr);
    gap:9px; margin-bottom:24px;
  }
  .amenity-item {
    background:white; border:1px solid #e8e0d5; border-radius:10px;
    padding:10px 8px; display:flex; flex-direction:column;
    align-items:center; gap:5px; font-size:.73rem; color:#555; text-align:center;
    transition:border-color .2s,background .2s;
  }
  .amenity-item:hover { border-color:#d4959f; background:#f5e8ea; }
  .amenity-item i { font-size:.95rem; color:#b76e79; }

  /* CTA BUTTONS */
  #modal-cta { display:flex; gap:8px; flex-wrap:wrap; }
  #modal-btn-call {
    flex:1; min-width:100px; padding:11px 16px; border-radius:10px;
    background:#1a1a2e; color:white; border:none;
    font-family:'DM Sans',sans-serif; font-size:.84rem; font-weight:500;
    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;
    transition:background .2s;
  }
  #modal-btn-call:hover { background:#b76e79; }
  #modal-btn-whatsapp {
    flex:1; min-width:100px; padding:11px 16px; border-radius:10px;
    background:#25d366; color:white; border:none;
    font-family:'DM Sans',sans-serif; font-size:.84rem; font-weight:500;
    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;
    transition:background .2s;
  }
  #modal-btn-whatsapp:hover { background:#1ebe5d; }
  #modal-btn-enquire {
    flex:1; min-width:100px; padding:11px 16px; border-radius:10px;
    background:white; color:#0e0e1a; border:1.5px solid #e8e0d5;
    font-family:'DM Sans',sans-serif; font-size:.84rem; font-weight:500;
    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;
    transition:all .2s;
  }
  #modal-btn-enquire:hover { border-color:#b76e79; color:#b76e79; background:#f5e8ea; }

  /* ── MINI ENQUIRY PANEL ── */
  #modal-enquiry-panel {
    position:fixed; bottom:24px; right:24px; z-index:8500;
    background:white; border-radius:16px; padding:24px;
    width:320px; box-shadow:0 20px 60px rgba(14,14,26,.22);
    border:1px solid #e8e0d5;
    transform:translateY(20px) scale(.95); opacity:0;
    pointer-events:none; transition:all .35s cubic-bezier(.34,1.56,.64,1);
  }
  #modal-enquiry-panel.open {
    transform:translateY(0) scale(1); opacity:1; pointer-events:all;
  }
  #modal-enquiry-close {
    position:absolute; top:12px; right:12px; width:26px; height:26px;
    border-radius:50%; border:none; background:#f5e8ea; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    font-size:10px; color:#b76e79; transition:background .2s,transform .2s;
  }
  #modal-enquiry-close:hover { background:#b76e79; color:white; transform:rotate(90deg); }
  #modal-enquiry-form input:focus,
  #modal-enquiry-form textarea:focus { border-color:#b76e79 !important; }

  /* ── RESPONSIVE ── */
  @media (max-width:720px) {
    #prop-modal-overlay { padding:0; align-items:flex-end; }
    #prop-modal {
      grid-template-columns:1fr;
      grid-template-rows:260px 1fr;
      width:100%; height:92vh; max-height:92vh;
      border-radius:20px 20px 0 0;
      transform:translateY(100%);
    }
    #prop-modal-overlay.open #prop-modal { transform:translateY(0); }
    #prop-modal-left {
  position: relative;
  overflow: hidden;  /* ← this is already there ✓ */
  background: #e8e0d5;
  height: 100%;
}
    #prop-modal-right { height:100%; overflow-y:scroll; -webkit-overflow-scrolling:touch; }
    #modal-amenities { grid-template-columns:repeat(2,1fr); }
    #modal-cta { flex-direction:column; }
    #modal-enquiry-panel { width:calc(100vw - 32px); right:16px; bottom:16px; }
  }

  @media (min-width:721px) and (max-width:1024px) {
    #prop-modal {
      max-width:720px;
      height:85vh; max-height:620px;
    }
  }
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // ── STATE ────────────────────────────────────────────────────────
  let currentSlide = 0;
  let totalSlides = 0;
  let currentProp = null;

  // ── HELPERS ──────────────────────────────────────────────────────
  function devLabel(dev) {
    const m = { Oberoi: 'Oberoi Realty', Prestige: 'Prestige Group', Godrej: 'Godrej Properties', Kalpataru: 'Kalpataru' };
    return m[dev] || dev;
  }

  // ── SLIDER ───────────────────────────────────────────────────────
  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    document.getElementById('prop-slider-track').style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  document.getElementById('slider-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('slider-next').addEventListener('click', () => goToSlide(currentSlide + 1));

  // Touch swipe on image panel
  let touchStartX = 0;
  document.getElementById('prop-modal-left').addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  document.getElementById('prop-modal-left').addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 44) goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
  }, { passive: true });

  // ── OPEN MODAL ───────────────────────────────────────────────────
  window.openPropertyModal = function (propertyId) {
    const p = (typeof PROPERTIES !== 'undefined') ? PROPERTIES.find(x => x.id === propertyId) : null;
    if (!p) return;
    currentProp = p;

    // Images
    // const images = p.images || [p.image, p.image, p.image];
    const images = p.images && p.images.length
      ? [p.image, ...p.images]
      : [p.image];
    totalSlides = images.length;
    currentSlide = 0;

    // Build slides
    const track = document.getElementById('prop-slider-track');
    track.innerHTML = images.map(src =>
      `<div class="prop-slide"><img src="${src}" alt="${p.title}" onerror="this.src='https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80'"></div>`
    ).join('');
    track.style.transform = 'translateX(0)';

    // Build dots
    const dotsEl = document.getElementById('slider-dots');
    dotsEl.innerHTML = images.map((_, i) =>
      `<div class="slider-dot${i === 0 ? ' active' : ''}" data-i="${i}"></div>`
    ).join('');
    dotsEl.querySelectorAll('.slider-dot').forEach(d => {
      d.addEventListener('click', () => goToSlide(parseInt(d.dataset.i)));
    });
    document.getElementById('slider-prev').style.display = totalSlides > 1 ? 'flex' : 'none';
    document.getElementById('slider-next').style.display = totalSlides > 1 ? 'flex' : 'none';
    dotsEl.style.display = totalSlides > 1 ? 'flex' : 'none';

    // Badges
    const purposeMap = { Buy: 'b-buy', Rent: 'b-rent', Sell: 'b-sell' };
    const purposeIcon = { Buy: 'fa-key', Rent: 'fa-handshake', Sell: 'fa-tag' };
    const bP = document.getElementById('modal-badge-purpose');
    bP.className = purposeMap[p.for] || 'b-buy';
    bP.innerHTML = `<i class="fa-solid ${purposeIcon[p.for] || 'fa-key'} fa-xs"></i> ${p.for}`;

    const isRes = p.type === 'Residential';
    const bT = document.getElementById('modal-badge-type');
    bT.className = isRes ? 'b-res' : 'b-comm';
    bT.innerHTML = `<i class="fa-solid ${isRes ? 'fa-house' : 'fa-building'} fa-xs"></i> ${p.type}`;

    const bC = document.getElementById('modal-badge-category');
    if (p.category === 'New') { bC.className = 'show'; bC.innerHTML = '<i class="fa-solid fa-star fa-xs"></i> New Launch'; }
    else { bC.className = ''; bC.innerHTML = ''; }

    // Text fields
    document.getElementById('modal-developer').querySelector('span').textContent = devLabel(p.developer);
    document.getElementById('modal-title-el').textContent = p.title;
    document.getElementById('modal-location').querySelector('span').textContent = p.location;
    document.getElementById('modal-price-amount').textContent = p.price_display;
    document.getElementById('modal-price-sub').textContent = p.price_sub;
    document.getElementById('modal-config').querySelector('span').textContent = p.specs.config;
    document.getElementById('modal-area').querySelector('span').textContent = p.specs.area;

    // Tags
    const tagsEl = document.getElementById('modal-tags');
    const tagDefs = [
      { label: p.type, cls: isRes ? 'modal-tag-res' : 'modal-tag-comm', icon: isRes ? 'fa-house' : 'fa-building' },
      { label: p.for, cls: `modal-tag-${p.for.toLowerCase()}`, icon: purposeIcon[p.for] || 'fa-key' },
      { label: p.category === 'New' ? 'New Launch' : 'Resale', cls: p.category === 'New' ? 'modal-tag-new' : 'modal-tag-old', icon: p.category === 'New' ? 'fa-star' : 'fa-clock-rotate-left' },
      { label: p.specs.area, cls: 'modal-tag-area', icon: 'fa-ruler-combined' },
      { label: devLabel(p.developer), cls: 'modal-tag-dev', icon: 'fa-hard-hat' },
    ];
    tagsEl.innerHTML = tagDefs.map(t =>
      `<span class="modal-tag ${t.cls}"><i class="fa-solid ${t.icon} fa-xs"></i>${t.label}</span>`
    ).join('');

    // Description
    document.getElementById('modal-description').textContent = p.description ||
      `${p.title} is a premium ${p.type.toLowerCase()} property in ${p.location}, offered for ${p.for.toLowerCase()}. Developed by ${devLabel(p.developer)}, this ${p.specs.config} unit spans ${p.specs.area}.`;

    // Amenities
    const amenities = p.amenities || [
      { icon: 'fa-shield-halved', label: '24/7 Security' }, { icon: 'fa-car', label: 'Parking' },
      { icon: 'fa-person-swimming', label: 'Swimming Pool' }, { icon: 'fa-dumbbell', label: 'Gymnasium' },
      { icon: 'fa-tree', label: 'Garden' }, { icon: 'fa-wifi', label: 'High-Speed WiFi' },
      { icon: 'fa-bolt', label: 'Power Backup' }, { icon: 'fa-elevator', label: 'Elevator' },
      { icon: 'fa-child-reaching', label: 'Kids Play Area' },
    ];
    document.getElementById('modal-amenities').innerHTML = amenities.map(a =>
      `<div class="amenity-item"><i class="fa-solid ${a.icon}"></i>${a.label}</div>`
    ).join('');

    // CTA wiring
    document.getElementById('modal-btn-call').onclick = () => { window.location.href = `tel:+91${p.phone || '8181039039'}`; };
    document.getElementById('modal-btn-whatsapp').onclick = () => {
      window.open(`https://wa.me/91${p.phone || '8181039039'}?text=Hi, I'm interested in ${encodeURIComponent(p.title)} (${p.location})`, '_blank');
    };
    document.getElementById('modal-btn-enquire').onclick = openEnquiryPanel;

    // Open overlay
    const overlay = document.getElementById('prop-modal-overlay');
    const modal = document.getElementById('prop-modal');
    const right = document.getElementById('prop-modal-right');
    const left = document.getElementById('prop-modal-left');
    const isMobile = window.innerWidth <= 720;

    right.scrollTo({ top: 0, behavior: 'instant' });
    overlay.style.pointerEvents = 'all';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window._lenisInstance) window._lenisInstance.stop();

    // GSAP animations — slide up on mobile, scale on desktop
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: .3, ease: 'power2.out' });
    if (isMobile) {
      gsap.fromTo(modal, { y: '100%' }, { y: '0%', duration: .45, ease: 'expo.out' });
    } else {
      gsap.fromTo(modal, { y: 50, scale: .95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .5, ease: 'expo.out' });
      gsap.fromTo(left, { x: -28, opacity: 0 }, { x: 0, opacity: 1, duration: .55, ease: 'power3.out', delay: .1 });
    }

    const targets = ['#modal-developer', '#modal-title-el', '#modal-location', '#modal-price-block',
      '#modal-tags', '.modal-section-label', '#modal-description', '#modal-amenities', '#modal-cta']
      .map(s => right.querySelector(s)).filter(Boolean);
    gsap.fromTo(targets, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .42, ease: 'power2.out', stagger: .05, delay: .2 });
    gsap.fromTo(right.querySelectorAll('.amenity-item'), { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .32, ease: 'back.out(1.4)', stagger: .04, delay: .55 });
    gsap.fromTo(right.querySelectorAll('.modal-tag'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: .28, ease: 'power2.out', stagger: .04, delay: .35 });
  };

  // ── CLOSE MODAL ──────────────────────────────────────────────────
  function closeModal() {
    closeEnquiryPanel();
    const overlay = document.getElementById('prop-modal-overlay');
    const modal = document.getElementById('prop-modal');
    const isMobile = window.innerWidth <= 720;
    if (isMobile) {
      gsap.to(modal, { y: '100%', duration: .32, ease: 'power2.in' });
    } else {
      gsap.to(modal, { y: 28, scale: .96, opacity: 0, duration: .28, ease: 'power2.in' });
    }
    gsap.to(overlay, {
      opacity: 0, duration: .32, ease: 'power2.in', onComplete: () => {
        overlay.classList.remove('open');
        overlay.style.pointerEvents = 'none';
        document.body.style.overflow = '';
        if (window._lenisInstance) window._lenisInstance.start();
      }
    });
  }

  document.getElementById('prop-modal-close').addEventListener('click', closeModal);
  document.getElementById('prop-modal-overlay').addEventListener('click', e => { if (e.target.id === 'prop-modal-overlay') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ── ENQUIRY PANEL ────────────────────────────────────────────────
  function openEnquiryPanel() {
    const panel = document.getElementById('modal-enquiry-panel');
    if (currentProp) document.getElementById('modal-enquiry-title').textContent = currentProp.title;
    panel.classList.add('open');
  }
  function closeEnquiryPanel() {
    document.getElementById('modal-enquiry-panel').classList.remove('open');
  }
  document.getElementById('modal-enquiry-close').addEventListener('click', closeEnquiryPanel);

  document.getElementById('meq-submit').addEventListener('click', () => {
    const name = document.getElementById('meq-name').value.trim();
    const phone = document.getElementById('meq-phone').value.trim();
    if (!name || !phone) {
      gsap.fromTo('#meq-submit', { x: -5 }, { x: 0, duration: .4, ease: 'elastic.out(1,.3)' });
      return;
    }
    document.getElementById('modal-enquiry-form').style.display = 'none';
    document.getElementById('meq-success').style.display = 'block';
    gsap.fromTo('#meq-success', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(1.4)' });
  });

  // ── SMOOTH SCROLL INSIDE RIGHT PANEL (desktop wheel only) ───────
  (function () {
    const panel = document.getElementById('prop-modal-right');
    let curr = 0, tgt = 0, raf = null;
    function lerp(a, b, t) { return a + (b - a) * t; }
    function tick() {
      curr = lerp(curr, tgt, .12);
      if (Math.abs(curr - tgt) < 0.5) { curr = tgt; panel.scrollTop = Math.round(curr); raf = null; return; }
      panel.scrollTop = Math.round(curr);
      raf = requestAnimationFrame(tick);
    }
    // Only intercept wheel events — leave touch events alone for native mobile scroll
    panel.addEventListener('wheel', e => {
      e.preventDefault();
      tgt = Math.max(0, Math.min(panel.scrollHeight - panel.clientHeight, tgt + e.deltaY * 0.9));
      if (!raf) { curr = panel.scrollTop; raf = requestAnimationFrame(tick); }
    }, { passive: false });

    // Reset scroll position on open
    const _orig = panel.scrollTo.bind(panel);
    panel.scrollTo = function (opts) {
      if (opts && opts.behavior === 'instant') {
        curr = 0; tgt = 0;
        _orig({ top: 0 });
      } else {
        _orig(opts);
      }
    };
  })();

})();