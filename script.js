/* =========================================================
   SCRIPT.JS — BOOTSTRAP 5 MODAL & TOAST, 2-LANGUAGE (ID & EN),
   FLOATING FISH & SPARKLES
========================================================= */

// Kamus Terjemahan 2 Bahasa: ID (Indonesia) & EN (English)
const translations = {
  id: {
    navAbout: "Tentang",
    navProjects: "Projek",
    navSkills: "Skill",
    navCerts: "Sertifikat",
    navContact: "Kontak",
    heroGreeting: "Halo, Perkenalkan Saya",
    heroSubtitle: "Siswa SMKN 1 Blitar • Jurusan TJKT",
    heroDesc: "Selamat datang di portofolio digital saya. Saya adalah pelajar yang antusias mendalami teknologi jaringan komputer, manajemen basis data (database), serta pengembangan sistem aplikasi kasir yang terstruktur dan mudah digunakan.",
    heroBtnProjects: "Lihat Projek",
    heroBtnContact: "Hubungi Saya",
    aboutBadge: "Tentang Saya",
    aboutTitle: "Mengenal Lebih Dekat Perjalanan Belajar Saya",
    aboutPara1: "Halo! Saya Jessicca Dian Anggraini, siswa aktif di SMKN 1 Blitar jurusan TJKT (Teknik Jaringan Komputer dan Telekomunikasi). Saya memiliki minat besar pada arsitektur jaringan komputer, manajemen database, dan pembuatan sistem kasir yang praktis.",
    aboutPara2: "Melalui pembelajaran praktik di sekolah, saya terbiasa mengonfigurasi perangkat jaringan, merancang relasi tabel basis data, serta membangun alur transaksi kasir yang rapi dan akurat.",
    badgeSchoolLabel: "Sekolah",
    badgeMajorLabel: "Jurusan",
    badgeFocusLabel: "Fokus",
    badgeFocusValue: "Jaringan & Database",
    projBadge: "Karya & Praktik",
    projTitle: "Projek Saya",
    projSubtitle: "Implementasi sistem kasir dan manajemen basis data yang saya kerjakan dalam praktik kejuruan.",
    btnPreview: "Perbesar Gambar",
    proj1Tag: "Aplikasi Point of Sale",
    proj1Title: "Sistem Aplikasi Kasir",
    proj1Desc: "Pengembangan antarmuka dan alur kerja kasir yang mencakup input data produk, perhitungan total belanja secara otomatis, pencatatan pembayaran, hingga proses checkout transaksi yang cepat dan akurat.",
    proj2Tag: "Basis Data Relasional",
    proj2Title: "Perancangan & Manajemen Database",
    proj2Desc: "Perancangan struktur tabel relasional, pembuatan kueri SQL, serta pengelolaan penyimpanan data barang, stok inventaris, dan riwayat transaksi agar mendukung operasional kasir secara terstruktur.",
    skillsBadge: "Kompetensi TJKT",
    skillsTitle: "Keahlian",
    skillsSubtitle: "Keterampilan teknis dan praktis di bidang jaringan komputer, database, serta sistem kasir.",
    skill1Title: "Jaringan Komputer & Mikrotik",
    skill1Desc: "Instalasi LAN/WLAN, pengalamatan IP, pengkabelan jaringan terstruktur, serta konfigurasi dasar router Mikrotik.",
    skill2Title: "Manajemen Database & SQL",
    skill2Desc: "Merancang relasi tabel (ERD), menyusun kueri SQL, dan mengelola integritas basis data untuk kebutuhan aplikasi.",
    skill3Title: "Sistem Kasir / POS",
    skill3Desc: "Pengelolaan alur transaksi penjualan, pendataan stok barang masuk-keluar, dan pencatatan laporan kasir.",
    skill4Title: "Perakitan & Troubleshooting Hardware",
    skill4Desc: "Perakitan komponen PC, instalasi sistem operasi, serta diagnosis dan perbaikan gangguan perangkat keras.",
    certsBadge: "Pencapaian & Partisipasi",
    certsTitle: "Sertifikat",
    certsSubtitle: "Dokumentasi penghargaan kompetensi dan keikutsertaan dalam kegiatan olimpiade.",
    btnViewCert: "Klik untuk Memperbesar",
    cert1Tag: "Sertifikat Kompetensi",
    cert1Title: "Sertifikat Pencapaian & Kompetensi",
    cert1Desc: "Sertifikat pencapaian dan partisipasi aktif dalam pengembangan kompetensi keahlian siswa TJKT.",
    cert2Tag: "Sertifikat Olimpiade",
    cert2Title: "Sertifikat Peserta Olimpiade",
    cert2Desc: "Sertifikat keikutsertaan sebagai peserta olimpiade untuk mengasah kemampuan analisis dan daya saing akademik.",
    contactBadge: "Mari Terhubung",
    contactTitle: "Kontak",
    contactSubtitle: "Silakan hubungi saya melalui email atau Instagram pribadi untuk berdiskusi mengenai projek, jaringan komputer, maupun kolaborasi.",
    contactEmailLabel: "Email Pribadi",
    btnCopyEmail: "Salin Email",
    contactIgLabel: "Instagram Pribadi",
    footerTagline: "Siswa SMKN 1 Blitar • Jurusan TJKT",
    toastCopied: "Alamat email berhasil disalin!"
  },
  en: {
    navAbout: "About",
    navProjects: "Projects",
    navSkills: "Skills",
    navCerts: "Certificates",
    navContact: "Contact",
    heroGreeting: "Hello, Let Me Introduce Myself",
    heroSubtitle: "Student at SMKN 1 Blitar • TJKT Major",
    heroDesc: "Welcome to my digital portfolio. I am a passionate student exploring computer networking, database management, and building structured, user-friendly cashier application systems.",
    heroBtnProjects: "View Projects",
    heroBtnContact: "Contact Me",
    aboutBadge: "About Me",
    aboutTitle: "Getting to Know My Learning Journey",
    aboutPara1: "Hello! I am Jessicca Dian Anggraini, an active student at SMKN 1 Blitar majoring in TJKT (Computer Network and Telecommunications Engineering). I am deeply interested in computer networking, database management, and building practical cashier systems.",
    aboutPara2: "Through hands-on school projects, I regularly configure network devices, design relational database tables, and build clean, accurate cashier transaction workflows.",
    badgeSchoolLabel: "School",
    badgeMajorLabel: "Major",
    badgeFocusLabel: "Focus",
    badgeFocusValue: "Networking & Database",
    projBadge: "Works & Practice",
    projTitle: "My Projects",
    projSubtitle: "Practical implementations of cashier workflows and database management built during my vocational studies.",
    btnPreview: "Enlarge Image",
    proj1Tag: "Point of Sale Application",
    proj1Title: "Cashier Application System",
    proj1Desc: "Development of a cashier interface and workflow covering product input, automatic shopping total calculation, payment recording, and a fast, accurate checkout process.",
    proj2Tag: "Relational Database",
    proj2Title: "Database Design & Management",
    proj2Desc: "Designing relational database tables, writing SQL queries, and managing structured storage for items, inventory stock, and transaction history to support cashier operations.",
    skillsBadge: "TJKT Competencies",
    skillsTitle: "Skills",
    skillsSubtitle: "Technical and practical skills in computer networking, databases, and cashier systems.",
    skill1Title: "Computer Networking & Mikrotik",
    skill1Desc: "LAN/WLAN installation, IP addressing, structured network cabling, and basic Mikrotik router configuration.",
    skill2Title: "Database Management & SQL",
    skill2Desc: "Designing entity relationships (ERD), writing SQL queries, and maintaining data integrity for applications.",
    skill3Title: "Cashier / POS Systems",
    skill3Desc: "Managing sales transaction workflows, incoming and outgoing stock records, and cashier reporting.",
    skill4Title: "Hardware Assembly & Troubleshooting",
    skill4Desc: "PC component assembly, operating system installation, and hardware diagnostics and repair.",
    certsBadge: "Achievements & Participation",
    certsTitle: "Certificates",
    certsSubtitle: "Documentation of competency achievements and participation in academic olympiads.",
    btnViewCert: "Click to Enlarge",
    cert1Tag: "Competency Certificate",
    cert1Title: "Achievement & Competency Certificate",
    cert1Desc: "Certificate of achievement and active participation in TJKT student skill competency development.",
    cert2Tag: "Olympiad Certificate",
    cert2Title: "Olympiad Participant Certificate",
    cert2Desc: "Certificate of participation as an olympiad contestant to sharpen analytical thinking and academic competitiveness.",
    contactBadge: "Let's Connect",
    contactTitle: "Contact",
    contactSubtitle: "Feel free to reach out via email or personal Instagram to discuss projects, networking, or collaboration.",
    contactEmailLabel: "Personal Email",
    btnCopyEmail: "Copy Email",
    contactIgLabel: "Personal Instagram",
    footerTagline: "Student at SMKN 1 Blitar • TJKT Major",
    toastCopied: "Email address copied to clipboard!"
  }
};

let currentLang = 'id';

// Fungsi Mengubah Bahasa (ID atau EN)
function setLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.remove('active-lang');
  });

  const activeBtn = document.getElementById(`btn-lang-${lang}`);
  if (activeBtn) {
    activeBtn.classList.add('active-lang');
  }
}

// =========================================================
// GENERATOR AKSEN IKAN & SPARKLE BETERBANGAN (TONAL #95b8d1)
// =========================================================
function initFloatingAccents() {
  const container = document.getElementById('floating-accents');
  if (!container) return;

  const tonalColors = ['#95b8d1', '#779EB9', '#B8D0E3'];
  const totalParticles = 16;

  for (let i = 0; i < totalParticles; i++) {
    const el = document.createElement('div');
    const isFish = i % 2 === 0;
    const color = tonalColors[i % tonalColors.length];
    const leftPos = Math.floor(Math.random() * 92) + 4;
    const duration = (Math.random() * 10 + 15).toFixed(1);
    const delay = (Math.random() * -22).toFixed(1);
    const driftX = (Math.random() * 64 - 32).toFixed(0);
    const maxOpacity = (Math.random() * 0.25 + 0.38).toFixed(2);

    el.classList.add('flying-particle', isFish ? 'flying-fish' : 'flying-sparkle');
    el.style.left = `${leftPos}%`;
    el.style.color = color;
    el.style.setProperty('--duration', `${duration}s`);
    el.style.setProperty('--delay', `${delay}s`);
    el.style.setProperty('--drift-x', `${driftX}px`);
    el.style.setProperty('--max-opacity', maxOpacity);

    if (isFish) {
      const width = Math.floor(Math.random() * 14) + 28;
      const height = Math.round(width * 0.625);
      const faceRight = i % 4 === 0;

      el.style.width = `${width}px`;
      el.style.height = `${height}px`;

      if (faceRight) {
        el.innerHTML = `
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-100 h-100">
            <path d="M10 10C13.5 5 20 4 26 10C20 16 13.5 15 10 10Z" fill="currentColor" fill-opacity="0.22" />
            <path d="M10 10L4 5.5V14.5L10 10Z" fill="currentColor" fill-opacity="0.35" />
            <circle cx="21.5" cy="9.5" r="1" fill="currentColor" />
          </svg>
        `;
      } else {
        el.innerHTML = `
          <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-100 h-100">
            <path d="M22 10C18.5 5 12 4 6 10C12 16 18.5 15 22 10Z" fill="currentColor" fill-opacity="0.22" />
            <path d="M22 10L28 5.5V14.5L22 10Z" fill="currentColor" fill-opacity="0.35" />
            <circle cx="10.5" cy="9.5" r="1" fill="currentColor" />
          </svg>
        `;
      }
    } else {
      const size = Math.floor(Math.random() * 10) + 14;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor" class="w-100 h-100">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      `;
    }

    container.appendChild(el);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initFloatingAccents();

  // Auto-tutup Navbar Collapse di Mobile saat tautan menu diklik
  const navbarCollapseEl = document.getElementById('navbarNav');
  if (navbarCollapseEl && typeof bootstrap !== 'undefined') {
    document.querySelectorAll('#navbarNav .nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapseEl);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      });
    });
  }
});

// Fungsi Salin Email + Bootstrap Toast Konfirmasi
function copyEmail() {
  const email = 'chikaanggi989@gmail.com';
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);

  const toastEl = document.getElementById('copyToast');
  if (toastEl && typeof bootstrap !== 'undefined') {
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2800 });
    toast.show();
  }
}

// Bootstrap Modal Lightbox Preview Gambar
function openModal(imgSrc, titleText, fallbackDataUri) {
  const modalEl = document.getElementById('imageModal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');

  modalTitle.textContent = titleText || 'Preview';
  modalImg.onerror = function () {
    this.onerror = null;
    this.src = fallbackDataUri;
  };
  modalImg.src = imgSrc;

  if (modalEl && typeof bootstrap !== 'undefined') {
    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();
  }
}

// =========================================================
// SVG FALLBACK PLACEHOLDERS (Berbasis Palet #95b8d1)
// =========================================================
function getFallbackAvatarSVG() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="avBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#95b8d1"/>
        <stop offset="50%" stop-color="#B8D0E3"/>
        <stop offset="100%" stop-color="#DCE9F3"/>
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#avBg)"/>
    <circle cx="200" cy="180" r="95" fill="#F6F9FC" stroke="#1E2D3D" stroke-width="4"/>
    <text x="200" y="198" font-family="sans-serif" font-size="64" font-weight="bold" fill="#1E2D3D" text-anchor="middle">JDA</text>
    <rect x="115" y="310" width="170" height="36" rx="18" fill="#FFFFFF" stroke="#1E2D3D" stroke-width="3"/>
    <text x="200" y="334" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E2D3D" text-anchor="middle">pp.jpeg</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getFallbackKasirSVG() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
    <rect width="800" height="500" fill="#EDF4F9"/>
    <rect x="45" y="35" width="710" height="430" rx="24" fill="#FFFFFF" stroke="#1E2D3D" stroke-width="4"/>
    <rect x="45" y="35" width="710" height="56" rx="20" fill="#95b8d1" stroke="#1E2D3D" stroke-width="4"/>
    <text x="80" y="70" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1E2D3D">SISTEM APLIKASI KASIR — POS INTERFACE</text>
    
    <rect x="75" y="120" width="410" height="310" rx="16" fill="#F6F9FC" stroke="#1E2D3D" stroke-width="3"/>
    <text x="95" y="152" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E2D3D">Daftar Item Transaksi</text>
    <line x1="95" y1="166" x2="465" y2="166" stroke="#95b8d1" stroke-width="3"/>
    <rect x="95" y="185" width="370" height="38" rx="10" fill="#DCE9F3"/>
    <text x="110" y="210" font-family="monospace" font-size="14" font-weight="bold" fill="#1E2D3D">01. Produk A   x2    Rp 30.000</text>
    <rect x="95" y="235" width="370" height="38" rx="10" fill="#B8D0E3"/>
    <text x="110" y="260" font-family="monospace" font-size="14" font-weight="bold" fill="#1E2D3D">02. Produk B   x1    Rp 15.000</text>
    <rect x="95" y="285" width="370" height="38" rx="10" fill="#DCE9F3"/>
    <text x="110" y="310" font-family="monospace" font-size="14" font-weight="bold" fill="#1E2D3D">03. Produk C   x3    Rp 45.000</text>

    <rect x="510" y="120" width="215" height="310" rx="16" fill="#DCE9F3" stroke="#1E2D3D" stroke-width="3"/>
    <text x="617" y="160" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E2D3D" text-anchor="middle">TOTAL BAYAR</text>
    <text x="617" y="205" font-family="sans-serif" font-size="26" font-weight="bold" fill="#1E2D3D" text-anchor="middle">Rp 90.000</text>
    <rect x="535" y="350" width="165" height="48" rx="14" fill="#95b8d1" stroke="#1E2D3D" stroke-width="3"/>
    <text x="617" y="380" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1E2D3D" text-anchor="middle">CHECKOUT</text>
    <text x="400" y="452" font-family="sans-serif" font-size="14" font-weight="bold" fill="#465A6E" text-anchor="middle">Placeholder: kasir.jpeg</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getFallbackDatabaseSVG() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
    <rect width="800" height="500" fill="#F6F9FC"/>
    <rect x="45" y="35" width="710" height="430" rx="24" fill="#FFFFFF" stroke="#1E2D3D" stroke-width="4"/>
    <rect x="45" y="35" width="710" height="56" rx="20" fill="#B8D0E3" stroke="#1E2D3D" stroke-width="4"/>
    <text x="80" y="70" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1E2D3D">PERANCANGAN &amp; MANAJEMEN DATABASE</text>
    
    <rect x="75" y="130" width="195" height="165" rx="16" fill="#DCE9F3" stroke="#1E2D3D" stroke-width="3"/>
    <text x="172" y="160" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E2D3D" text-anchor="middle">TB_PRODUK</text>
    <line x1="90" y1="172" x2="255" y2="172" stroke="#1E2D3D" stroke-width="2"/>
    <text x="95" y="200" font-family="monospace" font-size="13" font-weight="bold" fill="#1E2D3D">PK id_produk</text>
    <text x="95" y="228" font-family="monospace" font-size="13" fill="#1E2D3D">   nama_produk</text>
    <text x="95" y="256" font-family="monospace" font-size="13" fill="#1E2D3D">   harga_jual</text>

    <rect x="305" y="175" width="205" height="175" rx="16" fill="#95b8d1" stroke="#1E2D3D" stroke-width="3"/>
    <text x="407" y="205" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E2D3D" text-anchor="middle">TB_TRANSAKSI</text>
    <line x1="320" y1="217" x2="495" y2="217" stroke="#1E2D3D" stroke-width="2"/>
    <text x="325" y="245" font-family="monospace" font-size="13" font-weight="bold" fill="#1E2D3D">PK id_transaksi</text>
    <text x="325" y="273" font-family="monospace" font-size="13" fill="#1E2D3D">FK id_produk</text>
    <text x="325" y="301" font-family="monospace" font-size="13" fill="#1E2D3D">   total_harga</text>

    <rect x="540" y="230" width="185" height="165" rx="16" fill="#EDF4F9" stroke="#1E2D3D" stroke-width="3"/>
    <text x="632" y="260" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1E2D3D" text-anchor="middle">TB_STOK</text>
    <line x1="555" y1="272" x2="710" y2="272" stroke="#1E2D3D" stroke-width="2"/>
    <text x="560" y="300" font-family="monospace" font-size="13" font-weight="bold" fill="#1E2D3D">PK id_stok</text>
    <text x="560" y="328" font-family="monospace" font-size="13" fill="#1E2D3D">   jumlah_masuk</text>
    <text x="560" y="356" font-family="monospace" font-size="13" fill="#1E2D3D">   sisa_stok</text>

    <path d="M270 210 L305 250" stroke="#1E2D3D" stroke-width="3"/>
    <path d="M510 270 L540 300" stroke="#1E2D3D" stroke-width="3"/>
    <text x="400" y="445" font-family="sans-serif" font-size="14" font-weight="bold" fill="#465A6E" text-anchor="middle">Placeholder: database.jpeg</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getFallbackCert1SVG() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550">
    <rect width="800" height="550" fill="#95b8d1"/>
    <rect x="35" y="35" width="730" height="480" rx="24" fill="#FFFFFF" stroke="#1E2D3D" stroke-width="4"/>
    <rect x="55" y="55" width="690" height="440" rx="16" fill="none" stroke="#95b8d1" stroke-width="4"/>
    <circle cx="400" cy="130" r="38" fill="#DCE9F3" stroke="#1E2D3D" stroke-width="3"/>
    <text x="400" y="140" font-family="sans-serif" font-size="30" text-anchor="middle">🏅</text>
    <text x="400" y="210" font-family="sans-serif" font-size="26" font-weight="bold" fill="#1E2D3D" text-anchor="middle">SERTIFIKAT PENCAPAIAN &amp; KOMPETENSI</text>
    <text x="400" y="252" font-family="sans-serif" font-size="16" fill="#465A6E" text-anchor="middle">Diberikan kepada:</text>
    <text x="400" y="302" font-family="sans-serif" font-size="28" font-weight="bold" fill="#1E2D3D" text-anchor="middle">JESSICCA DIAN ANGGRAINI</text>
    <text x="400" y="346" font-family="sans-serif" font-size="16" font-weight="bold" fill="#465A6E" text-anchor="middle">Siswa SMKN 1 Blitar — Jurusan TJKT</text>
    <rect x="315" y="410" width="170" height="36" rx="18" fill="#95b8d1" stroke="#1E2D3D" stroke-width="2.5"/>
    <text x="400" y="433" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E2D3D" text-anchor="middle">sertif1.jpeg</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getFallbackCertOlimSVG() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 550">
    <rect width="800" height="550" fill="#B8D0E3"/>
    <rect x="35" y="35" width="730" height="480" rx="24" fill="#FFFFFF" stroke="#1E2D3D" stroke-width="4"/>
    <rect x="55" y="55" width="690" height="440" rx="16" fill="none" stroke="#779EB9" stroke-width="4"/>
    <circle cx="400" cy="130" r="38" fill="#95b8d1" stroke="#1E2D3D" stroke-width="3"/>
    <text x="400" y="140" font-family="sans-serif" font-size="30" text-anchor="middle">🏆</text>
    <text x="400" y="210" font-family="sans-serif" font-size="26" font-weight="bold" fill="#1E2D3D" text-anchor="middle">SERTIFIKAT PESERTA OLIMPIADE</text>
    <text x="400" y="252" font-family="sans-serif" font-size="16" fill="#465A6E" text-anchor="middle">Diberikan kepada:</text>
    <text x="400" y="302" font-family="sans-serif" font-size="28" font-weight="bold" fill="#1E2D3D" text-anchor="middle">JESSICCA DIAN ANGGRAINI</text>
    <text x="400" y="346" font-family="sans-serif" font-size="16" font-weight="bold" fill="#465A6E" text-anchor="middle">Peserta Olimpiade — SMKN 1 Blitar</text>
    <rect x="300" y="410" width="200" height="36" rx="18" fill="#DCE9F3" stroke="#1E2D3D" stroke-width="2.5"/>
    <text x="400" y="433" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1E2D3D" text-anchor="middle">sertif-olim.jpeg</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}