// THE ROYAL VEG KITCHEN - Checkout & WhatsApp Order Confirmation
document.addEventListener('DOMContentLoaded', () => {
  const sum = document.getElementById('checkoutSummary');
  if (sum) {
    const cart = getCart();
    const t = calculateTotals();
    if (!cart.length) {
      sum.innerHTML = '<p>Your cart is empty. <a href="menu.html" style="color:var(--gold)">Add dishes first.</a></p>';
    } else {
      sum.innerHTML = cart.map(i => `<div class="summary-row"><span>${i.name} × ${i.qty}</span><span>₹${i.price * i.qty}</span></div>`).join('') +
        `<div class="summary-row"><span>Discount</span><span>-₹${t.discount}</span></div>
         <div class="summary-row"><span>Delivery</span><span>${t.delivery ? '₹' + t.delivery : 'FREE'}</span></div>
         <div class="summary-row"><span>GST (5%)</span><span>₹${t.gst}</span></div>
         <div class="summary-row summary-total"><span>Total Payable</span><span>₹${t.total}</span></div>`;
    }
  }
  const form = document.getElementById('checkoutForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cart = getCart();
    if (!cart.length) { showToast('Your cart is empty!'); return; }
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const addr = document.getElementById('custAddr').value.trim();
    const payment = document.getElementById('custPayment').value;
    const t = calculateTotals();
    const itemsText = cart.map(i => `- ${i.name} x ${i.qty} = ₹${i.price * i.qty}`).join('%0A');
    const waText = `*New Order - THE ROYAL VEG KITCHEN*%0AName: ${name}%0APhone: ${phone}%0AAddress: ${addr}%0APayment: ${payment}%0A%0A*Items:*%0A${itemsText}%0A%0ATotal: ₹${t.total} (incl. GST)`;
    window.open(`https://wa.me/919166485866?text=${waText}`, '_blank');
    localStorage.removeItem('rvk_cart');
    localStorage.removeItem('rvk_coupon');
    updateBadges();
    showToast('Order placed! Redirecting to WhatsApp confirmation.');
    form.reset();
  });
});
