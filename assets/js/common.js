/* ============================================================
   SITE NAVIGATION MAP (10 routes)
   ============================================================ */
const NAV = [
  {href:'index.html', label:'Home'},
  {href:'about.html', label:'About'},
  {href:'services.html', label:'Services'},
  {href:'industries.html', label:'Industries'},
  {href:'projects.html', label:'Projects'},
  
  {href:'articles.html', label:'Articles'},
  {href:'clients.html', label:'Clients'},
  {href:'careers.html', label:'Careers'},
  {href:'certifications.html', label:'Certification'},

  {href:'contact.html', label:'Contact'},
];

function currentPage(){
  const p = window.location.pathname.split('/').pop();
  return p === '' ? 'index.html' : p;
}

function renderHeader(){
  const cur = activeNavPage();
  const el = document.getElementById('site-header');

  if(!el) return;

  el.outerHTML = `
  <header id="siteHeader">
    <div class="container nav-wrap">

   <a
  href="index.html"
  class="logo company-logo"
  aria-label="IAIS UAE Home"
  style="
    width:300px !important;
    min-width:300px !important;
    max-width:300px !important;
    height:auto !important;
    flex:0 0 300px !important;
    display:flex !important;
    align-items:center !important;
  "
>
  <img
    src="/assets/Images/IAIS_UAE_Final_Logo-scaled.png"
    alt="IAIS UAE"
    class="header-logo-img"
    style="
      width:250px !important;
      min-width:250px !important;
      max-width:250px !important;
      height:auto !important;
      max-height:none !important;
      display:block !important;
      object-fit:contain !important;
    "
  >
</a>

      <nav
        class="nav-links"
        aria-label="Primary navigation"
      >
        ${NAV.map(n =>
          `<a
             href="${n.href}"
             class="${n.href === cur ? 'active' : ''}"
           >
             ${n.label}
           </a>`
        ).join('')}
      </nav>

      <div class="nav-actions">
        <a
          href="contact.html"
          class="btn btn-primary"
        >
          Contact Us
        </a>
      </div>

      <button
        class="burger"
        id="burgerBtn"
        type="button"
        aria-label="Open menu"
        aria-expanded="false"
        aria-controls="mobileNav"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </div>
  </header>

  <div
    class="mobile-nav-backdrop"
    id="mobileNavBackdrop"
  ></div>

  <aside
    class="mobile-nav"
    id="mobileNav"
    aria-hidden="true"
  >

    <div class="mobile-nav-head">

      <a
        href="index.html"
        class="mobile-nav-logo"
        aria-label="IAIS UAE Home"
      >
        <img
          src="/assets/Images/IAIS_UAE_Final_Logo-scaled.png"
          alt="IAIS UAE"
        >
      </a>

      <button
        class="mobile-nav-close"
        id="mobileCloseBtn"
        type="button"
        aria-label="Close menu"
      >
        <span></span>
        <span></span>
      </button>

    </div>

    <nav
      class="mobile-nav-links"
      aria-label="Mobile navigation"
    >
      ${NAV.map(n =>
        `<a
           href="${n.href}"
           class="${n.href === cur ? 'active' : ''}"
         >
           ${n.label}
         </a>`
      ).join('')}
    </nav>

    <div class="mobile-nav-cta">
      <a
        href="contact.html"
        class="btn btn-primary"
      >
        Request a Quote
      </a>
    </div>

  </aside>`;
}

function renderFooter(){
  const el = document.getElementById('site-footer');
  if(!el) return;
  el.outerHTML = `
  <footer>
    <div class="container">
      <div class="footer-top-note">
        ${ic('external')} Part of the IAIS Group — visit our India operations at <a href="https://iaisindia.com" target="_blank" rel="noopener">iaisindia.com</a>
      </div>
      <div class="footer-grid">
        <div class="footer-brand">
         <a href="index.html" class="logo company-logo" aria-label="IAIS UAE Home">
  <img
    src="/assets/Images/IAIS_UAE_Final_Logo-scaled.png"
    alt="IAIS India - IAIS UAE"
    class="header-logo-img"
  >
</a>
          <p>Industrial inspection, NDT and asset integrity services across the UAE and GCC — precision engineering for critical infrastructure, backed by the IAIS Group.</p>
          <div class="footer-social">
            <a href="https://www.linkedin.com/company/pwhtsolutions/posts/?feedView=all" aria-label="LinkedIn">${ic('users')}</a>
            <a href="https://iaisindia.com/" aria-label="Website">${ic('globe')}</a>
            <a href="mailto:i@iaisuae.com" aria-label="Email">${ic('mail')}</a>
          </div>
        </div>
        <div class="footer-col footer-services-all">
        <h5>Services</h5>

        <ul>
          <li>
            <a href="services.html#category-01">
              Asset Integrity Management &amp; Engineering
            </a>
          </li>

          <li>
            <a href="services.html#category-02">
              NDT &amp; Advanced Inspection Services
            </a>
          </li>

          <li>
            <a href="services.html#category-03">
              Tube, Heat Exchanger &amp; Boiler Inspection
            </a>
          </li>

          <li>
            <a href="services.html#category-04">
              Storage Tank Integrity
            </a>
          </li>

          <li class="footer-all-services-link">
            <a href="services.html">
              View Services &rarr;
            </a>
          </li>
        </ul>
      </div>

        <div class="footer-col">
          <h5>Company</h5>
          <ul>
            <li><a href="about.html">About IAIS UAE</a></li>
            <li><a href="projects.html">Projects</a></li>
            <li><a href="certifications.html">Certifications</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="articles.html">Articles</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>UAE Office</h5>
          <ul>
            <li><a href="contact.html">Musaffah Industrial Area, Abu Dhabi</a></li>
            <li><a href="tel:+91 9384127579">+91 93841 27579</a></li>
            <li><a href="mailto:i@iaisuae.com">i@iaisuae.com
</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>India Office</h5>
          <ul>
            <li><a href="contact.html">IAIS India — see Contact page</a></li>
            <li><a href="tel:+919384127579">+91 93841 27579</a></li>
            <li><a href="mailto:i@iaisindia.com">i@iaisindia.com</a></li>
            <li><a href="https://iaisindia.com" target="_blank" rel="noopener">iaisindia.com &rarr;</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; <span id="year"></span> IAIS UAE. All rights reserved. Part of the IAIS Group.</span>
        <div class="legal">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms-of-use.html">Terms of Use</a>
          <a href="contact.html"></a>
        </div>
      </div>
    </div>
  </footer>
  <button class="to-top" id="toTopBtn" aria-label="Back to top">
    <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
  </button>`;
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
}

function initChrome(){
  renderHeader();
  renderFooter();

  const header = document.getElementById('siteHeader');
  const toTopBtn = document.getElementById('toTopBtn');
  window.addEventListener('scroll', () => {
    if(header) header.classList.toggle('scrolled', window.scrollY > 40);
    if(toTopBtn) toTopBtn.classList.toggle('show', window.scrollY > 600);
  });
  if(toTopBtn) toTopBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  const burger = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');

  function openMobileMenu(){
    if(!burger || !mobileNav) return;

    mobileNav.classList.add('open');
    document.body.classList.add('menu-open');

    burger.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');

    if(mobileNavBackdrop){
      mobileNavBackdrop.classList.add('show');
    }
  }

  function closeMobileMenu(){
    if(!burger || !mobileNav) return;

    mobileNav.classList.remove('open');
    document.body.classList.remove('menu-open');

    burger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');

    if(mobileNavBackdrop){
      mobileNavBackdrop.classList.remove('show');
    }
  }

  if(burger && mobileNav){
    burger.addEventListener('click', () => {
      if(mobileNav.classList.contains('open')){
        closeMobileMenu();
      }else{
        openMobileMenu();
      }
    });

    if(mobileCloseBtn){
      mobileCloseBtn.addEventListener('click', closeMobileMenu);
    }

    if(mobileNavBackdrop){
      mobileNavBackdrop.addEventListener('click', closeMobileMenu);
    }

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', e => {
      if(e.key === 'Escape'){
        closeMobileMenu();
      }
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  revealEls.forEach(el => io.observe(el));

  // Counters
  function animateCount(el){
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();
    function frame(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.floor(eased * target);
      el.childNodes[0].nodeValue = val;
      if(progress < 1) requestAnimationFrame(frame);
      else el.childNodes[0].nodeValue = target;
    }
    requestAnimationFrame(frame);
  }
  const counterEls = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCount(entry.target);
        cio.unobserve(entry.target);
      }
    });
  }, {threshold:0.4});
  counterEls.forEach(el => cio.observe(el));
}

/* Generic contact/inquiry form success handler */
function wireForm(formId, fieldsId, successId){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById(fieldsId).style.display = 'none';
    document.getElementById(successId).classList.add('show');
  });
}

/* FAQ accordion */
function wireFaq(containerId){
  const wrap = document.getElementById(containerId);
  if(!wrap) return;
  wrap.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      wrap.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', initChrome);

const SERVICE_DETAIL_PAGES = [
  'ndt-inspection.html',
  'rope-access.html',
  'drone-inspection.html',
  'pwht.html',
  'heat-treatment.html',
  'asset-integrity.html',
  'corrosion-monitoring.html',
  'mechanical-testing.html',
  'metallurgical-services.html'
];

const INDUSTRY_DETAIL_PAGES = [
  'oil-gas.html',
  'petrochemical.html',
  'marine.html',
  'offshore.html',
  'power-plants.html',
  'construction.html',
  'manufacturing.html',
  'renewable-energy.html'
];

function currentPage() {
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  const page = cleanPath.split('/').pop();

  return page || 'index.html';
}

function activeNavPage() {
  const path = window.location.pathname;
  const page = currentPage();

  // Nested service pages
  if (/\/services\//.test(path)) {
    return 'services.html';
  }

  // Individual service pages
  if (SERVICE_DETAIL_PAGES.includes(page)) {
    return 'services.html';
  }

  // Individual industry pages
  if (INDUSTRY_DETAIL_PAGES.includes(page)) {
    return 'industries.html';
  }

  return page;
}


/* ============================================================
   IAIS ASSIST — FLOATING WEBSITE CHATBOT
   Lightweight, rule-based guide. No external API or database.
   Visitors explicitly choose whether to share messages by
   WhatsApp or email. This widget does not submit enquiries.
   ============================================================ */
function initializeIAISChatbox() {
  if (document.getElementById('iais-assist')) return;

  const styles = document.createElement('style');
  styles.id = 'iais-assist-styles';
  styles.textContent = `
    #iais-assist{font-family:Inter,'Segoe UI',Arial,sans-serif;line-height:1.5;color:#173348;}
    #iais-assist *{box-sizing:border-box;}
    #iais-assist [hidden]{display:none!important;}
    /* One floating 3D-style robot; no separate WhatsApp floating button. */
    body > a.whatsapp-float, body > a.whatsapp{display:none!important;}
    #iais-assist .iac-launcher{position:fixed;z-index:1900;right:20px;bottom:15px;width:143px;height:170px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0;border:0;background:transparent;color:#003b5c;font:800 12px/1.1 Inter,'Segoe UI',Arial,sans-serif;letter-spacing:.01em;cursor:pointer;filter:drop-shadow(0 8px 13px rgba(0,28,45,.20));transition:transform .26s ease;}
    #iais-assist .iac-launcher:hover{transform:translateY(-6px) scale(1.045);}
    #iais-assist .iac-launcher:focus-visible,#iais-assist button:focus-visible,#iais-assist a:focus-visible,#iais-assist input:focus-visible{outline:3px solid #f4b400;outline-offset:3px;}
    #iais-assist .iac-launcher-robot{display:block;position:absolute;bottom:22px;left:5px;width:133px;height:145px;pointer-events:none;}
    #iais-assist .iac-robot-art{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 7px 4px rgba(0,34,51,.16));animation:iac-float 3.2s ease-in-out infinite;transform-origin:center 64%;}
    #iais-assist .iac-robot-head{transform-origin:50% 62%;animation:iac-head 4.2s ease-in-out infinite;}
    #iais-assist .iac-robot-wave{transform-origin:111px 116px;animation:iac-wave 4.6s ease-in-out infinite;}
    #iais-assist .iac-robot-eyes{transform-origin:center;transform-box:fill-box;animation:iac-blink 6s infinite;}
    #iais-assist .iac-robot-light{animation:iac-glow 2.5s ease-in-out infinite;}
    #iais-assist .iac-speech{position:absolute;right:120px;top:7px;padding:9px 12px;border:1px solid #caeaf0;border-radius:13px 13px 3px 13px;background:#fff;color:#003b5c;font-size:12px;font-weight:800;line-height:1.2;white-space:nowrap;box-shadow:0 6px 18px rgba(0,39,57,.15);animation:iac-speech 5.6s ease-in-out infinite;}
    #iais-assist .iac-launcher-label{position:absolute;bottom:0;left:10px;right:10px;display:flex;align-items:center;justify-content:center;gap:6px;height:31px;border:1px solid rgba(255,255,255,.45);border-radius:30px;background:linear-gradient(120deg,#003b5c,#006f85);color:#fff;box-shadow:0 7px 17px rgba(0,38,59,.25);font-size:11.5px;letter-spacing:.02em;}
    #iais-assist .iac-launcher-label:before{content:'';width:7px;height:7px;border-radius:50%;background:#36e4bc;box-shadow:0 0 8px #36e4bc;}
    #iais-assist .iac-launcher[aria-expanded='true'] .iac-speech{display:none;}
    #iais-assist .iac-launcher[aria-expanded='true'] .iac-robot-art{animation-duration:1.7s;}
    @keyframes iac-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @keyframes iac-head{0%,75%,100%{transform:rotate(0)}20%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
    @keyframes iac-wave{0%,14%,40%,100%{transform:rotate(0)}19%,30%{transform:rotate(-20deg)}25%,35%{transform:rotate(10deg)}}
    @keyframes iac-blink{0%,46%,49%,75%,78%,100%{transform:scaleY(1)}47%,76%{transform:scaleY(.12)}}
    @keyframes iac-glow{0%,100%{opacity:.66}50%{opacity:1}}
    @keyframes iac-speech{0%,80%,100%{opacity:1;transform:translateY(0)}85%{opacity:.8;transform:translateY(-3px)}}
    @keyframes iac-panel-in{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes iac-msg-in{from{opacity:.2;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
    #iais-assist .iac-panel{position:fixed;z-index:1901;right:22px;bottom:177px;width:min(390px,calc(100vw - 32px));height:auto;max-height:min(600px,calc(100dvh - 194px));min-height:0;display:flex;flex-direction:column;overflow:hidden;margin:0!important;padding:0!important;border:1px solid #e3edf1;border-radius:20px;background:#fff;box-shadow:0 24px 65px rgba(0,28,46,.27);}
    #iais-assist .iac-panel:not([hidden]){animation:iac-panel-in .26s cubic-bezier(.2,.7,.2,1) both;}
    #iais-assist .iac-header{position:relative!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;z-index:1;flex:0 0 auto;width:100%;display:flex;align-items:center;gap:12px;margin:0!important;padding:16px 17px;background:linear-gradient(120deg,#00324f,#006477);color:#fff;}
    #iais-assist .iac-avatar{flex:none;display:grid;place-items:center;width:46px;height:46px;border:1px solid rgba(255,255,255,.35);border-radius:15px;background:rgba(255,255,255,.15);}
    #iais-assist .iac-avatar svg{width:29px;height:29px;stroke:#fff;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;}
    #iais-assist .iac-title{flex:1;min-width:0;}
    #iais-assist .iac-title strong{display:block;font-size:16px;font-weight:800;color:#fff;letter-spacing:.01em;}
    #iais-assist .iac-title span{display:flex;align-items:center;gap:6px;font-size:11px;color:#e0f7f8;}
    #iais-assist .iac-dot{display:inline-block;flex:none;width:7px;height:7px;background:#40e0b3;border-radius:50%;}
    #iais-assist .iac-close{width:34px;height:34px;display:grid;place-items:center;flex:none;border:1px solid rgba(255,255,255,.35);border-radius:10px;background:transparent;color:#fff;font-size:24px;line-height:1;cursor:pointer;}
    #iais-assist .iac-close:hover{background:rgba(255,255,255,.15);}
    #iais-assist .iac-chat{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 15px;background:linear-gradient(160deg,#f6fafc,#eef6f8);scrollbar-width:thin;}
    #iais-assist .iac-message{width:fit-content;max-width:89%;margin:0 0 13px;padding:11px 13px;border-radius:15px;white-space:pre-line;overflow-wrap:anywhere;font-size:13px;line-height:1.62;}
    #iais-assist .iac-message{animation:iac-msg-in .23s ease both;}
    #iais-assist .iac-message--bot{margin-right:auto;border:1px solid #e1eaee;border-bottom-left-radius:4px;background:#fff;color:#274253;box-shadow:0 3px 12px rgba(10,60,78,.05);}
    #iais-assist .iac-message--user{margin-left:auto;border-bottom-right-radius:4px;background:#006a7a;color:#fff;}
    #iais-assist .iac-links{display:flex;flex-wrap:wrap;gap:7px;margin:9px 0 0;}
    #iais-assist .iac-link{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:6px 10px;border:1px solid #bcdce4;border-radius:9px;color:#005b75;background:#eefbfc;text-decoration:none;font-size:11px;font-weight:750;line-height:1.4;transition:background .15s;}
    #iais-assist .iac-link:hover{background:#d6f4f5;}
    #iais-assist .iac-choices{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 13px;}
    #iais-assist .iac-choice{min-height:33px;padding:7px 11px;border:1px solid #bddfe5;border-radius:999px;color:#006073;background:#fff;font:700 11px/1.3 Inter,'Segoe UI',Arial,sans-serif;cursor:pointer;transition:background .15s,transform .15s;}
    #iais-assist .iac-choice:hover{background:#dff7f7;transform:translateY(-1px);}
    #iais-assist .iac-bottom{flex:0 0 auto!important;min-height:0!important;height:auto!important;margin:0!important;border-top:1px solid #e8eef1;background:#fff;padding:10px 12px 12px!important;}
    #iais-assist .iac-form{display:flex;align-items:center;gap:8px;margin:0!important;padding:0!important;min-height:0!important;}
    #iais-assist .iac-input{min-width:0;flex:1;min-height:42px;border:1px solid #d4e1e6;border-radius:11px;padding:9px 12px;color:#19384d;background:#fff;font:400 13px Inter,'Segoe UI',Arial,sans-serif;}
    #iais-assist .iac-input::placeholder{color:#78929d;}
    #iais-assist .iac-send{flex:none;width:42px;height:42px;display:grid;place-items:center;border:0;border-radius:11px;background:#00a3a3;color:#fff;cursor:pointer;}
    #iais-assist .iac-send:hover{background:#008f92;}
    #iais-assist .iac-send svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
    @media(max-width:540px){
      #iais-assist .iac-launcher{right:9px;bottom:9px;width:115px;height:143px;}
      #iais-assist .iac-launcher-robot{left:4px;bottom:20px;width:107px;height:120px;}
      #iais-assist .iac-launcher-label{left:7px;right:7px;height:28px;font-size:10.5px;}
      #iais-assist .iac-speech{top:4px;right:99px;font-size:10px;padding:7px 9px;}
      #iais-assist .iac-panel{right:10px;bottom:147px;width:calc(100vw - 20px);height:auto;max-height:min(590px,calc(100dvh - 165px));border-radius:17px;}
      #iais-assist .iac-header{padding:13px 14px;}
      #iais-assist .iac-chat{padding:13px;}
    }
    @media(max-height:510px){#iais-assist .iac-panel{top:9px;bottom:auto;height:calc(100dvh - 19px);min-height:0;}}
    @media(prefers-reduced-motion:reduce){#iais-assist *,#iais-assist *::before{transition:none!important;animation:none!important;scroll-behavior:auto!important;}}
  `;
  document.head.appendChild(styles);

  /* Animated metallic 3D-style mascot. It is inline SVG: no image file, AI service or API needed. */
  const robot3D = `<svg class="iac-robot-art" viewBox="0 0 156 166" role="img" aria-label="Friendly floating IAIS robot">
    <defs>
      <linearGradient id="iac-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".37" stop-color="#dce8f2"/><stop offset=".72" stop-color="#a7bccf"/><stop offset="1" stop-color="#eff9ff"/></linearGradient>
      <linearGradient id="iac-side" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c5dbe9"/><stop offset="1" stop-color="#789ab2"/></linearGradient>
      <linearGradient id="iac-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#002b42"/><stop offset=".63" stop-color="#034f66"/><stop offset="1" stop-color="#002336"/></linearGradient>
      <linearGradient id="iac-teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#87fff0"/><stop offset=".55" stop-color="#08c6c8"/><stop offset="1" stop-color="#008a9f"/></linearGradient>
      <radialGradient id="iac-glow-grad"><stop offset="0" stop-color="#42f5e3" stop-opacity=".65"/><stop offset="1" stop-color="#42f5e3" stop-opacity="0"/></radialGradient>
      <filter id="iac-dropshadow" x="-.35" y="-.35" width="1.7" height="1.8"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#00283b" flood-opacity=".3"/></filter>
    </defs>
    <ellipse cx="78" cy="156" rx="46" ry="5" fill="#022e48" opacity=".16"/>
    <g class="iac-robot-body">
      <rect x="53" y="120" width="50" height="33" rx="15" fill="url(#iac-side)" stroke="#7297ab" stroke-width="2"/>
      <rect x="58" y="123" width="40" height="26" rx="12" fill="url(#iac-shell)"/>
      <path d="M68 129h20v13H68z" fill="#004c66" opacity=".95" rx="5"/>
      <circle cx="78" cy="135" r="6" fill="url(#iac-teal)" class="iac-robot-light"/>
      <path d="M65 153v4M91 153v4" stroke="#6f8fa7" stroke-width="8" stroke-linecap="round"/>
      <path d="M49 127q-16 7-15 22" fill="none" stroke="#9eb9ce" stroke-width="10" stroke-linecap="round"/>
      <circle cx="34" cy="149" r="7" fill="url(#iac-shell)" stroke="#8baabc" stroke-width="1.5"/>
      <g class="iac-robot-wave">
        <path d="M108 128q13-6 18-21" fill="none" stroke="#a6c1d3" stroke-width="10" stroke-linecap="round"/>
        <path d="M127 107l-4-10m4 10 8-7m-8 7 10 2" stroke="#f2fbff" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="126" cy="108" r="7" fill="url(#iac-shell)" stroke="#a1b7c4" stroke-width="1"/>
      </g>
    </g>
    <g class="iac-robot-head" filter="url(#iac-dropshadow)">
      <path d="M77 23V11" stroke="#819eaf" stroke-width="6" stroke-linecap="round"/>
      <circle cx="77" cy="8" r="6" fill="url(#iac-teal)" stroke="#ecffff" stroke-width="2" class="iac-robot-light"/>
      <rect x="18" y="63" width="16" height="28" rx="8" fill="url(#iac-side)" stroke="#effaff" stroke-width="1.5"/>
      <rect x="122" y="63" width="16" height="28" rx="8" fill="url(#iac-side)" stroke="#effaff" stroke-width="1.5"/>
      <rect x="26" y="27" width="104" height="100" rx="35" fill="url(#iac-shell)" stroke="#f3fcff" stroke-width="2.5"/>
      <path d="M37 43Q55 29 89 31" fill="none" stroke="white" stroke-opacity=".94" stroke-width="5" stroke-linecap="round"/>
      <rect x="37" y="46" width="82" height="63" rx="25" fill="#5c8497" opacity=".45"/>
      <rect x="37" y="43" width="82" height="64" rx="24" fill="url(#iac-glass)" stroke="#70cdd7" stroke-opacity=".7" stroke-width="1.5"/>
      <path d="M47 51Q70 43 111 51" fill="none" stroke="#c7faff" stroke-opacity=".33" stroke-width="3" stroke-linecap="round"/>
      <g class="iac-robot-eyes">
        <rect x="51" y="66" width="21" height="16" rx="8" fill="url(#iac-teal)"/>
        <rect x="85" y="66" width="21" height="16" rx="8" fill="url(#iac-teal)"/>
        <rect x="55" y="67" width="7" height="4" rx="2" fill="white" opacity=".87"/>
        <rect x="89" y="67" width="7" height="4" rx="2" fill="white" opacity=".87"/>
      </g>
      <path d="M68 91q10 8 20 0" fill="none" stroke="#61f0e1" stroke-width="3" stroke-linecap="round"/>
      <circle cx="45" cy="93" r="2" fill="#42e0d7" opacity=".7"/>
      <circle cx="111" cy="93" r="2" fill="#42e0d7" opacity=".7"/>
      <rect x="64" y="115" width="28" height="5" rx="3" fill="#82a4b7" opacity=".85"/>
    </g>
    <circle cx="15" cy="39" r="10" fill="url(#iac-glow-grad)" class="iac-robot-light"/>
    <circle cx="142" cy="39" r="7" fill="url(#iac-glow-grad)" class="iac-robot-light"/>
  </svg>`;

  const iconRobot = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4v4M13 4h6M7 12a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V12Z"/><path d="M4 16v6m24-6v6M11 21c3 2 7 2 10 0"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="20" cy="15" r="1" fill="currentColor" stroke="none"/></svg>`;
  const iconSend = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-8.3 18-3.7-7-7-3.7L21 3Z"/><path d="M9 14 21 3"/></svg>`;

  const root = document.createElement('div');
  root.id = 'iais-assist';
  root.innerHTML = `
    <button type="button" class="iac-launcher" id="iac-launcher" aria-controls="iac-panel" aria-expanded="false" aria-label="Open IAIS Assist chat">
      <span class="iac-speech" aria-hidden="true">Hi! Need help?</span>
      <span class="iac-launcher-robot" aria-hidden="true">${robot3D}</span>
      <span class="iac-launcher-label">IAIS Assist</span>
    </button>
    <section class="iac-panel" id="iac-panel" role="region" aria-label="IAIS Assist virtual chat" hidden>
      <header class="iac-header">
        <div class="iac-avatar">${iconRobot}</div>
        <div class="iac-title"><strong>IAIS Assist</strong><span><i class="iac-dot"></i> Automated website guide</span></div>
        <button type="button" class="iac-close" id="iac-close" aria-label="Close IAIS Assist">&times;</button>
      </header>
      <div class="iac-chat" id="iac-chat" role="log" aria-live="polite" aria-relevant="additions" aria-label="Chat messages"></div>
      <div class="iac-bottom">
        <form class="iac-form" id="iac-form">
          <input class="iac-input" id="iac-input" type="text" maxlength="500" autocomplete="off" placeholder="Ask about services or careers..." aria-label="Your message" required>
          <button class="iac-send" type="submit" aria-label="Send question">${iconSend}</button>
        </form>
      </div>
    </section>`;
  document.body.appendChild(root);

  const launcher = document.getElementById('iac-launcher');
  const panel = document.getElementById('iac-panel');
  const closeButton = document.getElementById('iac-close');
  const chat = document.getElementById('iac-chat');
  const form = document.getElementById('iac-form');
  const input = document.getElementById('iac-input');
  let greeted = false;
  let currentChoices = null;

  // IAIS Assist Knowledge Base: guidance only, no AI API or live operator.
  const websiteLinks = {
    home: '/index.html',
    services: '/services.html',
    ndt: '/services.html#category-02',
    industries: '/industries.html',
    projects: '/projects.html',
    contact: '/contact.html',
    careers: '/careers.html',
    certifications: '/certifications.html',
    articles: '/articles.html',
    about: '/about.html',
    privacy: '/privacy-policy.html',
    terms: '/terms-of-use.html'
  };

  function scrollToLatest() {
    chat.scrollTop = chat.scrollHeight;
  }

  function addMessage(message, fromUser, links) {
    const bubble = document.createElement('div');
    bubble.className = 'iac-message ' + (fromUser ? 'iac-message--user' : 'iac-message--bot');
    bubble.textContent = message; // Avoid injecting visitor text into HTML.
    chat.appendChild(bubble);

    if (Array.isArray(links) && links.length) {
      const group = document.createElement('div');
      group.className = 'iac-links';
      links.forEach(item => {
        const anchor = document.createElement('a');
        anchor.className = 'iac-link';
        anchor.textContent = item.label;
        anchor.href = item.url;
        if (/^https?:\/\//.test(item.url)) {
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
        }
        group.appendChild(anchor);
      });
      chat.appendChild(group);
    }
    scrollToLatest();
  }

  function contactLinks(message) {
    const inquiry = (message || 'Hello IAIS UAE, I would like to speak to your team.').slice(0, 700);
    return [
      {label: 'WhatsApp our team', url: 'https://wa.me/919384127579?text=' + encodeURIComponent(inquiry)},
      {label: 'Email our team', url: 'mailto:i@iaisuae.com?subject=' + encodeURIComponent('IAIS UAE website enquiry') + '&body=' + encodeURIComponent(inquiry)},
      {label: 'Contact page', url: websiteLinks.contact}
    ];
  }

  function showChoices(items) {
    if (currentChoices) currentChoices.remove();
    const row = document.createElement('div');
    row.className = 'iac-choices';
    items.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'iac-choice';
      button.textContent = item.label;
      button.addEventListener('click', () => {
        addMessage(item.label, true);
        answer(item.key, item.label);
      });
      row.appendChild(button);
    });
    currentChoices = row;
    chat.appendChild(row);
    scrollToLatest();
  }

  const quickChoices = [
    {label:'Our services', key:'services'},
    {label:'NDT inspection', key:'ndt'},
    {label:'Get a quote', key:'quote'},
    {label:'Careers', key:'careers'},
    {label:'More questions', key:'topics'},
    {label:'Talk to our team', key:'human'}
  ];
  const topicChoices = {
    topics: [
      {label:'Inspection methods',key:'inspectionMenu'},
      {label:'Industrial services',key:'servicesMenu'},
      {label:'Projects & standards',key:'technicalMenu'},
      {label:'Quotes & scheduling',key:'quoteMenu'},
      {label:'Company & careers',key:'companyMenu'},
      {label:'Talk to team',key:'human'}
    ],
    inspectionMenu: [
      {label:'UT / ultrasonic',key:'ut'},
      {label:'PAUT',key:'paut'},
      {label:'TOFD',key:'tofd'},
      {label:'RT / radiography',key:'rt'},
      {label:'MT / PT / VT',key:'surface'},
      {label:'More topics',key:'topics'}
    ],
    servicesMenu: [
      {label:'Rope access',key:'rope'},
      {label:'Drone inspection',key:'drone'},
      {label:'PWHT & heat treatment',key:'pwht'},
      {label:'Storage tanks',key:'tank'},
      {label:'Pipelines & welding',key:'pipeline'},
      {label:'More topics',key:'technicalMenu'}
    ],
    technicalMenu: [
      {label:'Asset integrity',key:'asset'},
      {label:'Corrosion',key:'corrosion'},
      {label:'Risk-based inspection',key:'rbi'},
      {label:'Boilers & tubes',key:'boiler'},
      {label:'Codes & standards',key:'standards'},
      {label:'More questions',key:'topics'}
    ],
    quoteMenu: [
      {label:'Request quotation',key:'quote'},
      {label:'Project scheduling',key:'scheduling'},
      {label:'Inspection reports',key:'reports'},
      {label:'Service availability',key:'availability'},
      {label:'UAE / GCC coverage',key:'location'},
      {label:'More topics',key:'topics'}
    ],
    companyMenu: [
      {label:'Careers',key:'careers'},
      {label:'How to apply',key:'apply'},
      {label:'Project experience',key:'projects'},
      {label:'Certifications',key:'certifications'},
      {label:'Privacy & Terms',key:'privacy'},
      {label:'Contact team',key:'human'}
    ]
  };

  // Short, factual website guidance. Individual jobs, methods, approvals,
  // prices, timelines and site-specific decisions must be confirmed by the team.
  const helpTopics = {
    services: {
      text:'IAIS UAE presents NDT and advanced inspection, asset integrity, industrial engineering and related technical services for UAE and GCC projects. Choose a category to explore, or ask about a particular inspection method.',
      links:[{label:'All services',url:websiteLinks.services},{label:'Industries',url:websiteLinks.industries}]
    },
    ndt: {
      text:'NDT (non-destructive testing) helps evaluate equipment and welds without damaging them. Website topics include UT, RT, MT, PT, PAUT and TOFD. The appropriate method depends on the material, defect type and applicable standard.',
      links:[{label:'NDT services',url:websiteLinks.ndt}]
    },
    ut: {
      text:'Ultrasonic testing (UT) uses sound waves to inspect material and welds. Suitability, access, calibration, acceptance criteria and reporting must be reviewed for each job.',
      links:[{label:'Inspection services',url:websiteLinks.ndt}]
    },
    paut: {
      text:'Phased Array Ultrasonic Testing (PAUT) is an advanced ultrasonic method that can support weld and component inspection. Probe selection and scan plans depend on the component and governing code. For technical details, please ask our inspection team.',
      links:[{label:'Advanced NDT',url:websiteLinks.ndt}]
    },
    tofd: {
      text:'Time of Flight Diffraction (TOFD) is an ultrasonic technique used in suitable weld examinations. The required procedure, coverage and acceptance criteria are project-specific.',
      links:[{label:'Advanced NDT',url:websiteLinks.ndt}]
    },
    rt: {
      text:'Radiographic testing (RT) can help examine internal discontinuities. Feasibility and safety requirements, including any controlled exposure area, require review by qualified personnel.',
      links:[{label:'NDT services',url:websiteLinks.ndt}]
    },
    surface: {
      text:'MT (magnetic particle), PT (penetrant) and VT (visual) are inspection methods used for different surface and near-surface conditions. Material suitability and acceptance criteria vary by procedure and standard.',
      links:[{label:'NDT services',url:websiteLinks.ndt}]
    },
    rope: {
      text:'Rope access can support inspection at difficult-to-reach industrial locations. Please ask the team to confirm access arrangements, safety planning and the suitable inspection scope for your site.',
      links:[{label:'Explore services',url:websiteLinks.services}]
    },
    drone: {
      text:'Drone inspection can support visual assessment of selected industrial assets. Flights, location permissions, safety conditions and the available deliverables must be checked for each project.',
      links:[{label:'Explore services',url:websiteLinks.services}]
    },
    pwht: {
      text:'PWHT (post-weld heat treatment) and related thermal services are project-specific. Please provide the material, thickness, welding details, applicable standard and location so our technical team can review your requirement.',
      links:[{label:'Technical services',url:websiteLinks.services}]
    },
    heat: {
      text:'Heat treatment requirements vary with the material, component, process and applicable code. Our team can help review the stated specification and advise on the enquiry process.',
      links:[{label:'Technical services',url:websiteLinks.services}]
    },
    asset: {
      text:'Asset integrity work can include inspection planning, condition assessment, corrosion management, reliability support and life-extension review. The needed approach depends on the asset and its operating history.',
      links:[{label:'Asset integrity services',url:websiteLinks.services}]
    },
    corrosion: {
      text:'Corrosion management may involve inspection data, damage mechanisms, monitoring plans and risk review. For a real asset or damage concern, our engineering team needs the relevant service conditions and inspection history.',
      links:[{label:'Explore services',url:websiteLinks.services}]
    },
    rbi: {
      text:'Risk-Based Inspection (RBI) prioritises inspection using a structured risk assessment. Scope, methodology, available data and governing requirements should be agreed with qualified engineers.',
      links:[{label:'Asset integrity services',url:websiteLinks.services}]
    },
    tank: {
      text:'Storage tank inspection and integrity work may involve condition review, shell and floor assessment, NDT and reporting. Requirements depend on tank design, service and applicable inspection code.',
      links:[{label:'Storage tank services',url:websiteLinks.services}]
    },
    boiler: {
      text:'Boilers, heat exchangers and tubes require inspection methods suited to their geometry and service conditions. Please share the equipment type and inspection objective with the team.',
      links:[{label:'Boiler / tube inspection',url:websiteLinks.services}]
    },
    pipeline: {
      text:'Pipeline, piping and weld inspection requirements vary by material, construction phase and service conditions. The team can review your scope, drawings and applicable standards.',
      links:[{label:'Inspection services',url:websiteLinks.services}]
    },
    offshore: {
      text:'For marine and offshore assets, inspection access, safety, applicable class or project requirements and mobilisation all need to be reviewed. Please contact our team for project-specific details.',
      links:[{label:'Industries served',url:websiteLinks.industries}]
    },
    power: {
      text:'Power and utility facilities can need inspection, condition assessment, NDT and integrity planning. The relevant scope depends on the equipment and plant requirements.',
      links:[{label:'Industries served',url:websiteLinks.industries}]
    },
    welding: {
      text:'Weld inspection may involve VT, UT, RT, PAUT, TOFD or other methods as specified. Acceptance criteria cannot be determined without the applicable code and approved inspection procedure.',
      links:[{label:'NDT services',url:websiteLinks.ndt}]
    },
    failure: {
      text:'Failure investigation and root-cause review require evidence, service history, observations and engineering analysis. Please discuss the component and available documentation with the technical team.',
      links:[{label:'Explore services',url:websiteLinks.services}]
    },
    life: {
      text:'Remaining-life or fitness-for-service assessments depend on equipment condition, inspection results, operating conditions and applicable engineering standards. A qualified engineer must review the case.',
      links:[{label:'Asset integrity services',url:websiteLinks.services}]
    },
    reports: {
      text:'Inspection reporting requirements depend on the service, test procedure and client specification. Please ask the team what records, traceability and deliverables can be provided for your assignment.',
      links:[{label:'Contact page',url:websiteLinks.contact}]
    },
    standards: {
      text:'Inspection and engineering work may reference standards such as API, ASME, ISO or ASTM as appropriate. The specific edition, scope, procedure and acceptance requirements must be confirmed by a qualified technical person.',
      links:[{label:'Service information',url:websiteLinks.services}]
    },
    certifications: {
      text:'For company certifications, personnel qualifications, approvals or the validity of specific documents, please refer to the published Certifications page and request confirmation from the team.',
      links:[{label:'Certifications page',url:websiteLinks.certifications}]
    },
    safety: {
      text:'Inspection safety planning depends on site hazards, access, permits, equipment and method. Our team should confirm project-specific HSE requirements before any work begins.',
      links:[{label:'Contact team',url:websiteLinks.contact}]
    },
    industries: {
      text:'IAIS UAE serves industrial sectors including oil and gas, power, manufacturing, marine and related infrastructure. Visit Industries for the full list of applications and supported assets.',
      links:[{label:'Explore industries',url:websiteLinks.industries}]
    },
    projects: {
      text:'Our website includes selected IAIS Group project experience in industrial inspections and engineering. Please review the Projects page for published examples.',
      links:[{label:'Project experience',url:websiteLinks.projects}]
    },
    quote: {
      text:'For a quotation, please share the required service, project city, asset or equipment type, scope or drawings (if available), preferred schedule and how our team can reach you. The chatbot cannot calculate a binding price.',
      links:[]
    },
    scheduling: {
      text:'Inspection dates and mobilisation time depend on location, job scope, site access and team availability. Please contact the team for a confirmed schedule.',
      links:[]
    },
    availability: {
      text:'Service and personnel availability must be confirmed for your location and project dates. Our team can advise after reviewing the enquiry.',
      links:[]
    },
    payment: {
      text:'Commercial terms, invoicing, payment details and purchase-order requirements are handled by the IAIS UAE team. Please do not send payment information in this chat.',
      links:[]
    },
    location: {
      text:'The website lists a UAE presence in Musaffah Industrial Area, Abu Dhabi, with support across the UAE and GCC. Confirm visit arrangements and the precise office address with our team.',
      links:[{label:'Contact information',url:websiteLinks.contact}]
    },
    contact: {
      text:'You can reach the IAIS UAE team using the contact page, email or the published IAIS Group WhatsApp number below. Messages are sent only after you open and submit them in your own app.',
      links:[]
    },
    human: {
      text:'Of course. A member of the IAIS UAE team can explain your requirement more accurately. Please contact the team on WhatsApp or email and include your question, service and project location.',
      links:[]
    },
    careers: {
      text:'Interested in working with IAIS UAE? Visit the Careers page for the current application information. For job-specific eligibility, vacancies or application status, please contact the recruitment team.',
      links:[{label:'Careers page',url:websiteLinks.careers}]
    },
    apply: {
      text:'Please use the application instructions on our Careers page. IAIS Assist cannot receive CVs, personal identification or other application documents inside this chat.',
      links:[{label:'How to apply',url:websiteLinks.careers}]
    },
    about: {
      text:'IAIS UAE presents industrial inspection and asset-integrity support in the UAE, as part of the IAIS Group. Learn more about the organisation on our About page.',
      links:[{label:'About IAIS UAE',url:websiteLinks.about}]
    },
    articles: {
      text:'Explore inspection, materials, integrity and engineering topics in the website knowledge centre. For help applying an article to a specific asset, contact the team.',
      links:[{label:'Read articles',url:websiteLinks.articles}]
    },
    privacy: {
      text:'Our Privacy Policy provides information about enquiries, applicant details, analytics and how to contact us about privacy matters.',
      links:[{label:'Privacy Policy',url:websiteLinks.privacy}]
    },
    terms: {
      text:'Our Terms of Use cover website information, permitted use, intellectual property and service enquiries.',
      links:[{label:'Terms of Use',url:websiteLinks.terms}]
    }
  };

  // Ordered from specific to general to avoid confusing unrelated questions.
  const intentPatterns = [
    ['privacy',/\b(privacy|personal data|cookies?|analytics|clarity|tracking|gdpr)\b/i],
    ['terms',/\b(terms of use|terms and conditions|legal policy|copyright|website rules)\b/i],
    ['human',/\b(human|real person|live agent|someone to talk|speak to (a |an |your )?(person|engineer|expert|team)|talk to (an |a |your )?(engineer|expert|person|team))\b/i],
    ['apply',/\b(how (do|can) i apply|how to apply|want to apply|apply for (a |an )?(job|position|role|career)|job application|application status|submit (my )?(cv|resume)|send (my )?(cv|resume))\b/i],
    ['careers',/\b(job|career|vacanc(?:y|ies)|recruit|resume|hiring|internship|employment|interview|\bcv\b)\b/i],
    ['payment',/\b(payment|invoice|billing|purchase order|\bpo\b|bank account)\b/i],
    ['quote',/\b(quotation|quote|pricing|price|cost|estimate|rate|budget|proposal|how much)\b/i],
    ['scheduling',/\b(schedule|timeline|mobilis(?:e|ation)|mobiliz(?:e|ation)|how long|turnaround time|start date|deadline)\b/i],
    ['availability',/\b(available|availability|book a team|book inspection|urgent inspection|today|tomorrow)\b/i],
    ['paut',/\b(paut|phased[ -]?array)\b/i],
    ['tofd',/\b(tofd|time[ -]?of[ -]?flight)\b/i],
    ['rt',/\b(radiograph(?:y|ic)?|x[ -]?ray testing|radiographic testing|\brt\b)\b/i],
    ['surface',/\b(magnetic particle|dye penetrant|liquid penetrant|penetrant testing|visual testing|\bmpi\b|\bmt\b|\bpt\b|\bvt\b)\b/i],
    ['ut',/\b(ultrasonic|ultrasound testing|\but\b)\b/i],
    ['ndt',/\b(ndt|non[ -]?destructive|nondestructive|testing method)\b/i],
    ['rope',/\b(rope access|work at height|high[ -]?access)\b/i],
    ['drone',/\b(drone|uav|aerial inspection)\b/i],
    ['pwht',/\b(pwht|post[ -]?weld|post weld heat treatment)\b/i],
    ['heat',/\b(heat treatment|thermal processing)\b/i],
    ['rbi',/\b(rbi|risk[ -]?based inspection)\b/i],
    ['corrosion',/\b(corrosion|rust|metal loss|wall thinning|damage mechanism)\b/i],
    ['tank',/\b(storage tanks?|tank floors?|tank inspections?|tank integrity|tank bottoms?)\b/i],
    ['boiler',/\b(boiler|heat exchanger|tube inspection|heat[ -]?exchanger|eddy current|ect|iriss|rfet)\b/i],
    ['pipeline',/\b(pipeline|piping|pipe integrity|pipe inspection)\b/i],
    ['welding',/\b(weld|welding|fabrication inspection)\b/i],
    ['life',/\b(remaining life|life extension|fitness for service|\bffs\b|\brla\b)\b/i],
    ['failure',/\b(failure analysis|root cause|failure investigation|\brca\b|fracture analysis)\b/i],
    ['offshore',/\b(marine|offshore|ship|vessel inspection|class approval)\b/i],
    ['power',/\b(power plant|utilities|turbine|electricity generation)\b/i],
    ['certifications',/\b(certification|certified|accreditation|approval|credential|qualification)\b/i],
    ['standards',/\b(standard|code|asme|astm|api 5|api 6|api 510|api 570|iso |asnt|pcn|acceptance criteria|procedure|specification)\b/i],
    ['safety',/\b(hse|safety|permit to work|risk assessment|radiation safety)\b/i],
    ['reports',/\b(reports?|certificate of inspection|deliverables?|inspection results?|test records?)\b/i],
    ['industries',/\b(industries|sectors|oil and gas|petrochemical|manufacturing|construction|refiner(?:y|ies))\b/i],
    ['projects',/\b(projects?|portfolio|case stud(?:y|ies)|reference work)\b/i],
    ['articles',/\b(article|knowledge centre|blog|technical guide)\b/i],
    ['about',/\b(about iais|who are you|about your company|iais group|company profile)\b/i],
    ['location',/\b(location|office|address|where are you|where is|abu dhabi|musaffah|gcc|uae coverage|dubai|sharjah)\b/i],
    ['contact',/\b(contact|whatsapp|email|telephone|phone|call|number|reach you)\b/i],
    ['asset',/\b(asset integrity|integrity management|reliability|condition monitoring|predictive maintenance)\b/i],
    ['services',/\b(services?|capabilit(?:y|ies)|what do you do|what can you do|your offering)\b/i]
  ];

  function classify(message) {
    const value = message.toLowerCase().trim();
    if (/^(hi|hello|hey|good morning|good evening|help|menu)$/i.test(value)) return 'topics';
    if (/^(more|more questions|more topics|other questions|what else|show options)$/i.test(value)) return 'topics';
    for (const [intent, pattern] of intentPatterns) {
      if (pattern.test(value)) return intent;
    }
    return 'unknown';
  }

  function answer(intent, userText) {
    const entered = (userText || '').trim();
    let message = '';
    let links = [];
    let choices = [];

    if (intent === 'topics') {
      message = 'Here are some questions I can help you explore. Choose a topic below, or type your own question.';
      choices = topicChoices.topics;
    } else if (topicChoices[intent]) {
      const prompts = {
        inspectionMenu:'Which NDT method would you like to learn about?',
        servicesMenu:'Choose an industrial inspection or engineering service:',
        technicalMenu:'Select an asset-integrity or technical subject:',
        quoteMenu:'How can we help you plan an enquiry?',
        companyMenu:'What would you like to know about IAIS UAE?'
      };
      message = prompts[intent] || 'Please choose a topic:';
      choices = topicChoices[intent];
    } else if (helpTopics[intent]) {
      const topic = helpTopics[intent];
      message = topic.text;
      links = topic.links ? topic.links.slice() : [];

      // For questions requiring human confirmation, always make handoff easy.
      const humanTopics = ['quote','scheduling','availability','payment','contact','human',
        'careers','apply','certifications','standards','safety','reports','paut','tofd',
        'heat','pwht','offshore','rbi','life','failure'];
      if (humanTopics.includes(intent)) {
        links.push(...contactLinks('Hello IAIS UAE, I need help with: ' + entered));
      }
      const related = {
        services:topicChoices.topics,
        ndt:topicChoices.inspectionMenu,
        asset:topicChoices.technicalMenu,
        quote:topicChoices.quoteMenu,
        careers:topicChoices.companyMenu
      };
      choices = related[intent] || [
        {label:'More questions',key:'topics'},
        {label:'Get a quote',key:'quote'},
        {label:'Talk to our team',key:'human'}
      ];
    } else {
      // Never pretend to know a technical or unrelated answer.
      message = 'Thanks for your question. I may not have enough reliable information to answer that correctly. Our IAIS UAE team can explain your requirement and provide the right details. Please contact them using one of the options below.';
      links = contactLinks('Hello IAIS UAE team, please help me with this question:\n' + entered);
      choices = [
        {label:'Talk to our team',key:'human'},
        {label:'Browse questions',key:'topics'},
        {label:'Our services',key:'services'}
      ];
    }
    addMessage(message, false, links);
    showChoices(choices);
  }

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    launcher.setAttribute('aria-label', 'IAIS Assist chat open');
    if (!greeted) {
      addMessage('Hello! 👋 I’m IAIS Assist, your automated IAIS UAE website guide. Ask me about NDT methods, industrial services, inspection planning, careers or quotations. If I cannot answer reliably, I’ll help you contact our team.', false);
      showChoices(quickChoices);
      greeted = true;
    }
    input.focus();
  }

  function closeChat() {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', 'Open IAIS Assist chat');
    launcher.focus();
  }

  launcher.addEventListener('click', () => panel.hidden ? openChat() : closeChat());
  closeButton.addEventListener('click', closeChat);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) closeChat();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addMessage(question, true);
    input.value = '';
    answer(classify(question), question);
    input.focus();
  });
}

document.addEventListener('DOMContentLoaded', initializeIAISChatbox);
