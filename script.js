// ==========================================================================
// FILE JAVASCRIPT: MENGATUR LOGIKA KODE DAN INTERAKSI HALAMAN WEB
// ==========================================================================

// 1. Membuat variabel 'count' untuk menyimpan jumlah klik tombol (dimulai dari angka 0)
let count = 0;

// 2. Mengambil elemen tombol dari HTML yang memiliki ID 'clickBtn' dan menyimpannya dalam variabel 'button'
const button = document.getElementById('clickBtn');

// 3. Mengambil elemen kotak teks dari HTML yang memiliki ID 'output' dan menyimpannya dalam variabel 'output'
const output = document.getElementById('output');

// 4. Menambahkan 'EventListener' (pendengar acara/kejadian) pada tombol
//    Setiap kali pengguna mengklik ('click') tombol tersebut, fungsi di dalam kurung kurawal {} akan dijalankan:
button.addEventListener('click', () => {
  // a. Menambahkan nilai variabel 'count' sebanyak 1 (count = count + 1)
  count++;

  // b. Mengubah teks di dalam elemen 'output' menggunakan template literals (tanda ` `) 
  //    untuk menampilkan jumlah klik terbaru secara dinamis
  output.textContent = `Hebat! Anda telah mengklik tombol ini sebanyak ${count} kali! 🎉`;
});
