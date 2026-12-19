// THE ROYAL VEG KITCHEN - Global UI, Theme, Preloader, Lightbox
function updateBadges() {
  const cartCount = (JSON.parse(localStorage.getItem('rvk_cart') || '[]')).reduce((s, i) => s + i.qty, 0);
  const wishCount = (JSON.parse(localStorage.getItem('rvk_wish') || '[]')).length;
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
  document.querySelectorAll('.wish-count').forEach(el => el.textContent = wishCount);
}

function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('rvk_theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('open');
}

function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (lb && img) { img.src = src; lb.classList.add('open'); }
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
}

window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) setTimeout(() => pre.classList.add('hide'), 350);
  if (localStorage.getItem('rvk_theme') === 'light') document.body.classList.add('light-mode');
  updateBadges();
});

window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (btn) btn.style.display = window.scrollY > 300 ? 'grid' : 'none';
});
