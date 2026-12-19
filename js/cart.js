// THE ROYAL VEG KITCHEN - Cart, Wishlist & Coupons
const COUPONS = { ROYAL20: 20, FEAST15: 15, FAMILY10: 10 };

function getCart() { return JSON.parse(localStorage.getItem('rvk_cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('rvk_cart', JSON.stringify(cart)); updateBadges(); }

function getWishlist() { return JSON.parse(localStorage.getItem('rvk_wish') || '[]'); }
function saveWishlist(w) { localStorage.setItem('rvk_wish', JSON.stringify(w)); updateBadges(); }

function addToCart(id) {
  const qtyEl = document.getElementById(`qty-${id}`);
  const qty = qtyEl ? Math.max(1, parseInt(qtyEl.value) || 1) : 1;
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id: prod.id, name: prod.name, price: prod.price, img: prod.img, qty });
  saveCart(cart);
  showToast(`${prod.name} added to cart!`);
}

function toggleWishlist(id, btn) {
  let w = getWishlist();
  if (w.includes(id)) {
    w = w.filter(x => x !== id);
    if (btn) { btn.classList.remove('active'); btn.innerHTML = '<i class="far fa-heart"></i>'; }
    showToast('Removed from wishlist');
  } else {
    w.push(id);
    if (btn) { btn.classList.add('active'); btn.innerHTML = '<i class="fas fa-heart"></i>'; }
    showToast('Saved to wishlist!');
  }
  saveWishlist(w);
}

function updateQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
  showToast('Item removed from cart');
}

function calculateTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const couponCode = (localStorage.getItem('rvk_coupon') || '').toUpperCase();
  const discountPct = COUPONS[couponCode] || 0;
  const discount = Math.round(subtotal * (discountPct / 100));
  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  const gst = Math.round((subtotal - discount) * 0.05);
  const total = Math.max(0, subtotal - discount + delivery + gst);
  return { subtotal, discount, discountPct, couponCode, delivery, gst, total };
}

function applyCoupon() {
  const input = document.getElementById('couponInput');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (COUPONS[code]) {
    localStorage.setItem('rvk_coupon', code);
    showToast(`Coupon ${code} applied (${COUPONS[code]}% OFF)!`);
  } else {
    localStorage.removeItem('rvk_coupon');
    showToast('Invalid coupon. Try ROYAL20, FEAST15 or FAMILY10');
  }
  renderCartPage();
}

function renderCartPage() {
  const tbody = document.getElementById('cartBody');
  const sum = document.getElementById('cartSummary');
  if (!tbody || !sum) return;
  const cart = getCart();
  if (!cart.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:30px;">Your cart is empty. <a href="menu.html" style="color:var(--gold);text-decoration:underline;">Explore Menu</a></td></tr>';
    sum.innerHTML = '<p>Add delicious 100% vegetarian dishes to proceed.</p>';
    return;
  }
  tbody.innerHTML = cart.map(i => `
    <tr>
      <td><div class="cart-item-info"><img src="${i.img}" alt="${i.name}"><span>${i.name}</span></div></td>
      <td>₹${i.price}</td>
      <td>
        <div class="qty-control">
          <button onclick="updateQty(${i.id}, -1)">-</button>
          <span>${i.qty}</span>
          <button onclick="updateQty(${i.id}, 1)">+</button>
        </div>
      </td>
      <td>₹${i.price * i.qty}</td>
      <td><button class="btn btn-outline btn-sm" onclick="removeFromCart(${i.id})"><i class="fas fa-trash"></i></button></td>
    </tr>`).join('');
  const t = calculateTotals();
  sum.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>₹${t.subtotal}</span></div>
    <div class="summary-row"><span>Discount (${t.couponCode || 'None'})</span><span>-₹${t.discount}</span></div>
    <div class="summary-row"><span>Delivery Charges</span><span>${t.delivery ? '₹' + t.delivery : 'FREE'}</span></div>
    <div class="summary-row"><span>GST (5%)</span><span>₹${t.gst}</span></div>
    <div class="summary-row summary-total"><span>Grand Total</span><span>₹${t.total}</span></div>`;
}
