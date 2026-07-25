/* ==========================================================================
   SCRIPT.JS: LOGIKA & INTERAKSI UTAMA WEB BELAJAR FRONT-END
   ========================================================================== */

// 1. DATA KODE CONTOH KARTU (MODAL)
const codeSnippets = {
  html: `<!-- CONTOH STRUKTUR HTML DASAR -->
<!DOCTYPE html>
<html lang="id">
<head>
  <title>Halaman Pertamaku</title>
</head>
<body>
  <h1>Hello World!</h1>
  <p>Ini adalah paragraf pertama saya di HTML.</p>
  <button>Klik Saya</button>
</body>
</html>`,

  css: `/* CONTOH DESAIN & GAYA CSS */
body {
  background-color: #0f172a;
  color: white;
  font-family: Arial, sans-serif;
}

button {
  background: #38bdf8;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
}`,

  js: `// CONTOH INTERAKSI JAVASCRIPT
const button = document.querySelector('button');

button.addEventListener('click', () => {
  alert('Selamat! Anda berhasil mencoba JavaScript 🎉');
});`
};

// 2. DATA KUIS INTERAKTIF
const quizData = [
  {
    question: "Apa singkatan dari HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Mode Line",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "Properti CSS apa yang digunakan untuk mengubah warna latar belakang?",
    options: [
      "color",
      "background-color",
      "border-color",
      "text-style"
    ],
    correct: 1
  },
  {
    question: "Bagaimana cara membuat pesan peringatan (popup) di JavaScript?",
    options: [
      "msg('Halo');",
      "console.log('Halo');",
      "alert('Halo');",
      "popup('Halo');"
    ],
    correct: 2
  },
  {
    question: "Properti CSS apa yang membuat sudut kotak menjadi melengkung?",
    options: [
      "border-style",
      "border-radius",
      "corner-shape",
      "box-shadow"
    ],
    correct: 1
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

// 3. TAB SWITCHING SYSTEM
document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Hapus status aktif dari semua tab
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Aktifkan tab yang diklik
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      document.getElementById(targetId).classList.add('active');

      // Jika membuka playground, jalankan render awal
      if (targetId === 'playground') {
        updatePlayground();
      }
    });
  });

  // 4. PROGRESS BAR & CHECKLIST TRACKER
  const checkBtns = document.querySelectorAll('.btn-check');
  const progressFill = document.querySelector('.progress-fill');
  const progressText = document.getElementById('progress-text');
  const completedCount = document.getElementById('completed-count');

  function updateProgress() {
    const total = checkBtns.length;
    const completed = document.querySelectorAll('.btn-check.completed').length;
    const percentage = Math.round((completed / total) * 100);

    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Selesai`;
    completedCount.textContent = `${completed}/${total} Modul`;
  }

  checkBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('completed');
      if (btn.classList.contains('completed')) {
        btn.textContent = '✓ Selesai';
      } else {
        btn.textContent = 'Tandai Selesai';
      }
      updateProgress();
    });
  });

  // 5. LIVE PLAYGROUND EDITOR SYSTEM
  const htmlEditor = document.getElementById('html-code');
  const cssEditor = document.getElementById('css-code');
  const previewFrame = document.getElementById('preview-iframe');

  function updatePlayground() {
    if (!htmlEditor || !cssEditor || !previewFrame) return;
    
    const htmlValue = htmlEditor.value;
    const cssValue = cssEditor.value;

    const fullContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>${cssValue}</style>
      </head>
      <body>
        ${htmlValue}
      </body>
      </html>
    `;

    const documentFrame = previewFrame.contentDocument || previewFrame.contentWindow.document;
    documentFrame.open();
    documentFrame.write(fullContent);
    documentFrame.close();
  }

  if (htmlEditor && cssEditor) {
    htmlEditor.addEventListener('input', updatePlayground);
    cssEditor.addEventListener('input', updatePlayground);
  }

  // 6. KUIS INTERAKTIF SYSTEM
  loadQuiz();

  // 7. MODAL SYSTEM (LIHAT CONTOH KODE)
  window.openModal = function(type) {
    const modal = document.getElementById('code-modal');
    const modalCode = document.getElementById('modal-code-content');
    const modalTitle = document.getElementById('modal-title');

    modalTitle.textContent = `Contoh Kode ${type.toUpperCase()}`;
    modalCode.textContent = codeSnippets[type] || 'Kode tidak ditemukan.';
    modal.classList.add('active');
  };

  window.closeModal = function() {
    document.getElementById('code-modal').classList.remove('active');
  };
});

// FUNGSI UNTUK MEMATIKAN & MENAMPILKAN KUIS
function loadQuiz() {
  const questionEl = document.getElementById('quiz-question');
  const optionsEl = document.getElementById('quiz-options');
  const scoreEl = document.getElementById('quiz-score');

  if (!questionEl || !optionsEl) return;

  if (currentQuizIndex >= quizData.length) {
    questionEl.textContent = `🎉 Kuis Selesai! Skor Anda: ${quizScore} / ${quizData.length * 25}`;
    optionsEl.innerHTML = `
      <button class="btn-action" style="width:100%; padding: 1rem;" onclick="resetQuiz()">Ulangi Kuis 🔄</button>
    `;
    return;
  }

  const currentQuiz = quizData[currentQuizIndex];
  questionEl.textContent = `${currentQuizIndex + 1}. ${currentQuiz.question}`;
  optionsEl.innerHTML = '';

  currentQuiz.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = option;
    btn.onclick = () => selectOption(index, btn);
    optionsEl.appendChild(btn);
  });

  if (scoreEl) scoreEl.textContent = `Skor: ${quizScore}`;
}

function selectOption(selectedIndex, buttonEl) {
  const currentQuiz = quizData[currentQuizIndex];
  const allBtns = document.querySelectorAll('.quiz-option-btn');

  allBtns.forEach(btn => btn.disabled = true);

  if (selectedIndex === currentQuiz.correct) {
    buttonEl.classList.add('correct');
    quizScore += 25;
  } else {
    buttonEl.classList.add('wrong');
    allBtns[currentQuiz.correct].classList.add('correct');
  }

  setTimeout(() => {
    currentQuizIndex++;
    loadQuiz();
  }, 1200);
}

function resetQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  loadQuiz();
}
