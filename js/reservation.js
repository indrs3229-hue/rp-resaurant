// THE ROYAL VEG KITCHEN - Table Reservation Logic
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reservationForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const email = document.getElementById('resEmail').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const note = document.getElementById('resNote').value.trim();

    if (!name || !phone || !date || !time) {
      showToast('Please fill all required booking fields.');
      return;
    }
    const msg = encodeURIComponent(
      `Namaste THE ROYAL VEG KITCHEN!%0A*Table Reservation Request*%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email}%0ADate: ${date}%0ATime: ${time}%0AGuests: ${guests}%0ASpecial Request: ${note || 'None'}`
    );
    document.getElementById('resSuccess').style.display = 'block';
    document.getElementById('resWhatsappLink').href = `https://wa.me/919166485866?text=${msg}`;
    showToast('Reservation confirmed! Send via WhatsApp to finalize.');
    form.reset();
  });
});
