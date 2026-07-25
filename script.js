// ========================================
// PENGATURAN
// 👉 Ganti nama di bawah ini dengan nama panggilan pasanganmu
// ========================================
const NAMA_PASANGAN = "sayanggg";

document.addEventListener('DOMContentLoaded', () => {

  // Isi semua placeholder nama pasangan di halaman
  document.querySelectorAll('.fariellaa-resmita').forEach((el) => {
    el.textContent = NAMA_PASANGAN;
  });
  document.title = `Selamat Ulang Tahun, ${NAMA_PASANGAN} 🎂`;

  // Ambil semua elemen halaman & kontrol navigasi
  const pages = Array.from(document.querySelectorAll('.page'));
  const totalHalaman = pages.length;
  const dotsContainer = document.getElementById('dotsContainer');
  const pageCounter = document.getElementById('pageCounter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const bukaBtn = document.getElementById('bukaBtn');
  const ulangBtn = document.getElementById('ulangBtn');
  const app = document.getElementById('app');

  let halamanSekarang = 0;

  // Buat titik navigasi (dots) otomatis sesuai jumlah halaman
  pages.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Ke halaman ${i + 1}`);
    dot.addEventListener('click', () => tampilkanHalaman(i));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);
  dots[0].classList.add('active');

  // Fungsi utama: pindah ke halaman tertentu
  function tampilkanHalaman(index) {
    if (index < 0 || index >= totalHalaman || index === halamanSekarang) return;
    pages[halamanSekarang].classList.remove('active');
    dots[halamanSekarang].classList.remove('active');

    halamanSekarang = index;

    pages[halamanSekarang].classList.add('active');
    dots[halamanSekarang].classList.add('active');
    pageCounter.textContent = `${halamanSekarang + 1} / ${totalHalaman}`;
    prevBtn.disabled = halamanSekarang === 0;
    nextBtn.disabled = halamanSekarang === totalHalaman - 1;
  }

  // Tombol panah navigasi
  prevBtn.addEventListener('click', () => tampilkanHalaman(halamanSekarang - 1));
  nextBtn.addEventListener('click', () => tampilkanHalaman(halamanSekarang + 1));

  // Tombol khusus di halaman sampul & penutup
  if (bukaBtn) bukaBtn.addEventListener('click', () => tampilkanHalaman(1));
  if (ulangBtn) ulangBtn.addEventListener('click', () => tampilkanHalaman(0));

  // Navigasi dengan tombol panah keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') tampilkanHalaman(halamanSekarang + 1);
    if (e.key === 'ArrowLeft') tampilkanHalaman(halamanSekarang - 1);
  });

  // Navigasi geser (swipe) untuk layar sentuh
  let touchStartX = 0;
  app.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  app.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const selisih = touchEndX - touchStartX;
    if (Math.abs(selisih) > 50) {
      if (selisih < 0) tampilkanHalaman(halamanSekarang + 1);
      else tampilkanHalaman(halamanSekarang - 1);
    }
  }, { passive: true });

  // Kondisi awal navigasi
  pageCounter.textContent = `1 / ${totalHalaman}`;
  prevBtn.disabled = true;
  nextBtn.disabled = totalHalaman <= 1;

  // Buat hiasan hati mengambang di latar belakang
  const floatingContainer = document.getElementById('floatingHearts');
  const simbolHati = ['🤍', '💕', '✨'];
  for (let i = 0; i < 18; i++) {
    const hati = document.createElement('span');
    hati.className = 'hati-mengambang';
    hati.textContent = simbolHati[Math.floor(Math.random() * simbolHati.length)];
    hati.style.left = `${Math.random() * 100}%`;
    hati.style.fontSize = `${12 + Math.random() * 14}px`;
    hati.style.animationDuration = `${8 + Math.random() * 10}s`;
    hati.style.animationDelay = `${Math.random() * 10}s`;
    floatingContainer.appendChild(hati);
  }

});
