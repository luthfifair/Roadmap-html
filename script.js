// ==========================================================================
// KODE JAVASCRIPT: LOGIKA & INTERAKSI WEB (Bikin Web Jadi Hidup)
// ==========================================================================

// 1. Tempat menyimpan jumlah hitungan klik (mulai dari angka 0)
let count = 0;

// 2. Ambil tombol dari HTML berdasarkan ID 'clickBtn'
const button = document.getElementById('clickBtn');

// 3. Ambil kotak tulisan dari HTML berdasarkan ID 'output'
const output = document.getElementById('output');

// 4. Jalankan perintah di bawah setiap kali tombol diklik
button.addEventListener('click', () => {
  // Tambah hitungan +1 setiap kali diklik
  count++;

  // Tampilkan pesan baru di kotak output
  output.textContent = `Hebat! Anda telah mengklik tombol ini sebanyak ${count} kali! 🎉`;
});
