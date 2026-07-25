/* ==========================================================================
   SCRIPT.JS: LOGIKA PORTOFOLIO PERSONAL - MUHAMMAD LUTHFI FERNANDA
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. PENANGAN FORM KONTAK (SIMULASI PENGIRIMAN PESAN)
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Mencegah halaman refresh saat tombol kirim diklik

      // Ambil nilai dari input nama & email
      const nameInput = document.getElementById('form-name').value;

      // Tampilkan pesan konfirmasi ramah
      alert(`Terima kasih ${nameInput}! Pesan Anda telah berhasil terkirim. Saya akan segera menghubungi Anda kembali. 🚀`);

      // Kosongkan form setelah berhasil kirim
      contactForm.reset();
    });
  }

  // 2. NAVIGASI HALUS (SMOOTH SCROLL) UNTUK TAUTAN NAVBAR
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');

      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
});
