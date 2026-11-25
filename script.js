/**
 * script.js - Sistem Dwibahasa (BM / EN) dan Navigasi Laman Web Beruas
 */

// 1. Fungsi Penukaran Bahasa
function setLanguage(lang) {
    // Cari semua elemen yang mempunyai atribut data-ms dan data-en
    const elements = document.querySelectorAll('[data-ms][data-en]');
    
    elements.forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text !== null) {
            el.innerHTML = text;
        }
    });

    // Simpan tetapan bahasa dalam storan pelayar (localStorage)
    localStorage.setItem('portal_beruas_lang', lang);

    // Kemas kini gaya butang aktif
    const btnMs = document.getElementById('btn-ms');
    const btnEn = document.getElementById('btn-en');
    
    if (btnMs && btnEn) {
        if (lang === 'en') {
            btnEn.classList.add('active-lang');
            btnMs.classList.remove('active-lang');
        } else {
            btnMs.classList.add('active-lang');
            btnEn.classList.remove('active-lang');
        }
    }

    // Tukar atribut lang dokumen HTML
    document.documentElement.lang = lang;
}

// 2. Inisialisasi Apabila Dokumen Siap Dimuatkan
document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi Bahasa (Default: 'ms')
    const savedLang = localStorage.getItem('portal_beruas_lang') || 'ms';
    setLanguage(savedLang);

    // Dengar klik pada butang penukar bahasa
    const btnMs = document.getElementById('btn-ms');
    const btnEn = document.getElementById('btn-en');

    if (btnMs) {
        btnMs.addEventListener('click', () => setLanguage('ms'));
    }
    if (btnEn) {
        btnEn.addEventListener('click', () => setLanguage('en'));
    }

    // Navigasi Menu Mudah Alih (Responsive Mobile Menu)
    const menuBtn = document.getElementById("menu-button");
    const navLinks = document.getElementById("nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuBtn.setAttribute("aria-expanded", isOpen);
            const currentLang = localStorage.getItem('portal_beruas_lang') || 'ms';
            if (isOpen) {
                menuBtn.textContent = currentLang === 'en' ? "✕ Close" : "✕ Tutup";
            } else {
                menuBtn.textContent = currentLang === 'en' ? "☰ Menu" : "☰ Menu";
            }
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.textContent = "☰ Menu";
            });
        });
    }
});
