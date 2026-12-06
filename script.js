async function loadLayout() {
    const headerPlaceholder = document.getElementById("header-placeholder");
    const footerPlaceholder = document.getElementById("footer-placeholder");

    try {
        if (headerPlaceholder) {
            const res = await fetch("header.html");
            headerPlaceholder.innerHTML = await res.text();
        }
        if (footerPlaceholder) {
            const res = await fetch("footer.html");
            footerPlaceholder.innerHTML = await res.text();
        }
    } catch (err) {
        console.error("Gagal memuatkan header/footer. Pastikan dijalankan di pelayan tempatan (XAMPP/Live Server).", err);
    }

    initNavigation();
    initLanguage();
}

function initNavigation() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a[data-page]").forEach(link => {
        if (link.getAttribute("data-page") === currentPage) {
            link.classList.add("active");
        }
    });

    const menuBtn = document.getElementById("menu-button");
    const navLinks = document.getElementById("nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuBtn.setAttribute("aria-expanded", isOpen);
            const lang = localStorage.getItem("portal_beruas_lang") || "ms";
            menuBtn.textContent = isOpen ? (lang === "en" ? "✕" : "✕") : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.textContent = "☰";
            });
        });
    }
}

function setLanguage(lang) {
    document.querySelectorAll("[data-ms][data-en]").forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text !== null) {
            el.innerHTML = text;
        }
    });

    localStorage.setItem("portal_beruas_lang", lang);
    document.documentElement.lang = lang;

    const btnMs = document.getElementById("btn-ms");
    const btnEn = document.getElementById("btn-en");
    if (btnMs && btnEn) {
        btnMs.classList.toggle("active-lang", lang === "ms");
        btnEn.classList.toggle("active-lang", lang === "en");
    }

    const searchInput = document.getElementById("map-search");
    if (searchInput) {
        searchInput.placeholder = lang === "en"
            ? "Search location name or address..."
            : "Cari nama lokasi atau alamat...";
    }

    if (typeof renderMapLocations === "function" && document.getElementById("beruas-main-map")) {
        renderMapLocations();
    }
}

function initLanguage() {
    const savedLang = localStorage.getItem("portal_beruas_lang") || "ms";
    setLanguage(savedLang);

    const btnMs = document.getElementById("btn-ms");
    const btnEn = document.getElementById("btn-en");
    if (btnMs) btnMs.addEventListener("click", () => setLanguage("ms"));
    if (btnEn) btnEn.addEventListener("click", () => setLanguage("en"));
}

function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const errorEl = document.getElementById("form-error");
    const emailBtn = document.getElementById("btn-send-email");

    function validateAndGetData() {
        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();
        const lang = localStorage.getItem("portal_beruas_lang") || "ms";

        if (!name || !email || !subject || !message) {
            errorEl.textContent = lang === "en"
                ? "Please fill in all required fields."
                : "Sila lengkapkan semua ruangan yang diperlukan.";
            return null;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            errorEl.textContent = lang === "en"
                ? "Please enter a valid email address."
                : "Sila masukkan alamat e-mel yang sah.";
            return null;
        }

        errorEl.textContent = "";
        return { name, email, subject, message };
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = validateAndGetData();
        if (!data) return;

        const text = `Salam, saya ingin menghubungi Portal Beruas:%0A%0A*Nama:* ${encodeURIComponent(data.name)}%0A*E-mel:* ${encodeURIComponent(data.email)}%0A*Subjek:* ${encodeURIComponent(data.subject)}%0A*Mesej:* ${encodeURIComponent(data.message)}`;
        window.open(`https://wa.me/60133964530?text=${text}`, "_blank", "noopener,noreferrer");
    });
}

const categoryMeta = {
    "tempat-menarik": { ms: "Tempat Menarik", en: "Attractions", color: "#1b4332" },
    "makanan": { ms: "Makanan", en: "Food", color: "#b45309" },
    "penginapan": { ms: "Penginapan", en: "Accommodations", color: "#1d4ed8" },
    "kemudahan": { ms: "Kemudahan", en: "Facilities", color: "#4b5563" }
};

const allLocations = [
    // Tempat Menarik
    { category: "tempat-menarik", name: "Muzium Beruas", lat: 4.5013, lng: 100.7802, address: "Jalan Besar, 32700 Beruas", url: "https://maps.app.goo.gl/L5HXkYYhL6Tja1xC7" },
    { category: "tempat-menarik", name: "Air Terjun Ulu Licin", lat: 4.5261, lng: 100.7817, address: "Air Terjun Ulu Licin, Beruas", url: "https://maps.app.goo.gl/ZAHN2T4CryUhqT9U9" },
    { category: "tempat-menarik", name: "Beruas Street Art (Mural Walk)", lat: 4.5013, lng: 100.7817, address: "Lorong Inderawati, Beruas", url: "https://maps.app.goo.gl/c3bk4r4K4oqqKz2h6" },
    { category: "tempat-menarik", name: "Dataran Gangga Negara", lat: 4.5013, lng: 100.7813, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/EmXU45PJV5L5dxD19" },
    { category: "tempat-menarik", name: "Dataran Beruas", lat: 4.5018, lng: 100.7806, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/pQN5LhmkfCSDPrcD6" },

    // Makanan
    { category: "makanan", name: "Rumah Makan Opah Zah Beruas", lat: 4.5014901, lng: 100.7847246, address: "Belakang Masjid As Saadah, Jalan Kg Tersusun", url: "https://www.google.com/maps/place/Rumah+Makan+Opah+Zah+Beruas/@4.5014901,100.7847246,17z" },
    { category: "makanan", name: "Leybor Kitchen", lat: 4.5018093, lng: 100.7804817, address: "Dataran Beruas, Jalan Pejabat Penghulu", url: "https://www.google.com/maps/place/Leybor+Kitchen/@4.5018093,100.7804817,17z" },
    { category: "makanan", name: "Kedai Abg Mee & Burger Kampung", lat: 4.5036784, lng: 100.7422933, address: "Kampung Che Putih, Jalan Taiping", url: "https://www.google.com/maps/place/Kedai+Abg+Mee+Kg+Che+Puteh+%26+Burger+Kampung/@4.5036784,100.7422933,17z" },
    { category: "makanan", name: "Kedai Makan Makteh Siah", lat: 4.4926147, lng: 100.7922940, address: "Lot 7991 Kg Paya Takung", url: "https://www.google.com/maps/place/Kedai+Makan+Makteh+Siah/@4.4926147,100.792294,17z" },
    { category: "makanan", name: "Restoran Asam Pedas (Che Puan Odah)", lat: 4.5007229, lng: 100.7806834, address: "No 14, Jalan Besar, Beruas", url: "https://www.google.com/maps/place/Restoran+Asam+Pedas+(Che+Puan+Odah+Legacy)/@4.5007229,100.7806834,17z" },
    { category: "makanan", name: "ADAM BURGER Beruas", lat: 4.4990659, lng: 100.7880091, address: "3, Jalan Parit, Beruas", url: "https://www.google.com/maps/place/ADAM+BURGER+Beruas/@4.4990659,100.7880091,17z" },
    { category: "makanan", name: "Tekak Haus by Shazam Desserts", lat: 4.5023892, lng: 100.7805893, address: "No 3, Jalan Kg Kilang", url: "https://www.google.com/maps/place/Tekak+Haus+by+Shazam+Desserts/@4.5023892,100.7805893,17z" },
    { category: "makanan", name: "NZ Kopitiam", lat: 4.5023672, lng: 100.7805866, address: "3, Laluan Anggerik 1, Beruas", url: "https://www.google.com/maps/place/NZ+Kopitiam/@4.5023672,100.7805866,17z" },
    { category: "makanan", name: "Warung Zarinah Nasi Lemak Berlauk", lat: 4.5023006, lng: 100.7806020, address: "No 1, Gerai, Jalan Kampung Kilang", url: "https://www.google.com/maps/place/Warung+Zarinah+Nasi+Lemak+Berlauk/@4.5023006,100.780602,17z" },
    { category: "makanan", name: "Jee Mart Café", lat: 4.4998, lng: 100.7855, address: "Lot 2241, Jalan Parit, Beruas", url: "https://maps.app.goo.gl/Lu4ZcEw2bcbqFTEg8" },

    // Penginapan
    { category: "penginapan", name: "Homestay JZ", lat: 4.4985, lng: 100.7790, address: "Kampung Kota, 32700 Beruas", url: "https://maps.app.goo.gl/o4BCi4isrQGJZmsX8" },
    { category: "penginapan", name: "Homestay D'Kebun Bruas", lat: 4.5060, lng: 100.7680, address: "Jalan Taiping, Kampung Changkat", url: "https://maps.app.goo.gl/K3ADUAHkvmARfgfp9" },
    { category: "penginapan", name: "Homestay Pehuma @ Beruas", lat: 4.5243, lng: 100.8536, address: "Ladang KOOP Pehuma, Kg Buruk Bakul", url: "https://maps.app.goo.gl/a3bkr1dhUj5vMwpA6" },
    { category: "penginapan", name: "Roomstay Masjid As-Saadah", lat: 4.5018, lng: 100.7842, address: "Masjid As-Saadah, Beruas", url: "https://maps.app.goo.gl/9zPLx5TFhFCoj7Qr9" },

    // Kemudahan
    { category: "kemudahan", name: "Pasar Awam Beruas", lat: 4.5017, lng: 100.7807, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/4FoWAAcTFhkWueaz6" },
    { category: "kemudahan", name: "Stesen Minyak Shell", lat: 4.5005, lng: 100.7818, address: "Jalan Besar 42, Beruas", url: "https://maps.app.goo.gl/YB9ZiZJJDwJVcgDX7" },
    { category: "kemudahan", name: "Stesen Minyak FIVE", lat: 4.5004, lng: 100.7831, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/LHj5RSMgutinTQNRA" },
    { category: "kemudahan", name: "ATM BSN Beruas", lat: 4.5006, lng: 100.7824, address: "55, Jalan Besar, Beruas", url: "https://maps.app.goo.gl/ZQVzGtaixR11yvqf9" },
    { category: "kemudahan", name: "Klinik Kesihatan Beruas", lat: 4.4976, lng: 100.7890, address: "Jalan Besar Bruas Manjung", url: "https://maps.app.goo.gl/fdHk1XRg82EVerRG6" },
    { category: "kemudahan", name: "Masjid As-Saadah", lat: 4.5006, lng: 100.7842, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/9zPLx5TFhFCoj7Qr9" },
    { category: "kemudahan", name: "Masjid Al Qadim (Masjid Lama)", lat: 4.4959, lng: 100.7904, address: "32700 Beruas, Perak", url: "https://maps.app.goo.gl/66MCPKuJsNjhWR2L9" }
];

let mainMap = null;
let markerLayer = null;
let activeCategory = "all";
let searchQuery = "";

function initMainMap() {
    const mapEl = document.getElementById("beruas-main-map");
    if (!mapEl || typeof L === "undefined") return;

    mainMap = L.map("beruas-main-map").setView([4.5015, 100.7810], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }).addTo(mainMap);

    markerLayer = L.layerGroup().addTo(mainMap);

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderMapLocations();
        });
    });

    const searchInput = document.getElementById("map-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderMapLocations();
        });
    }

    renderMapLocations();
}

function renderMapLocations() {
    if (!mainMap || !markerLayer) return;

    markerLayer.clearLayers();
    const listEl = document.getElementById("location-list");
    const countEl = document.getElementById("location-count");
    const lang = localStorage.getItem("portal_beruas_lang") || "ms";
    const btnLabel = lang === "en" ? "Open Google Maps →" : "Buka Google Maps →";

    const filtered = allLocations.filter(loc => {
        const matchCat = activeCategory === "all" || loc.category === activeCategory;
        const matchSearch = !searchQuery ||
            loc.name.toLowerCase().includes(searchQuery) ||
            loc.address.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    if (countEl) {
        countEl.textContent = lang === "en"
            ? `${filtered.length} locations found`
            : `${filtered.length} lokasi ditemui`;
    }

    if (listEl) listEl.innerHTML = "";

    const bounds = [];

    filtered.forEach(place => {
        const meta = categoryMeta[place.category];
        const catLabel = lang === "en" ? meta.en : meta.ms;

        const marker = L.circleMarker([place.lat, place.lng], {
            radius: 8,
            fillColor: meta.color,
            color: "#ffffff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9
        }).addTo(markerLayer);

        marker.bindPopup(`
            <div style="margin-bottom:4px;">
                <span class="cat-tag" style="background:${meta.color};">${catLabel}</span>
            </div>
            <div class="map-popup-title">${place.name}</div>
            <div class="map-popup-address">${place.address}</div>
            <a class="map-popup-link" href="${place.url}" target="_blank" rel="noopener noreferrer">${btnLabel}</a>
        `);

        bounds.push([place.lat, place.lng]);

        if (listEl) {
            const li = document.createElement("li");
            li.className = "location-item";
            li.innerHTML = `
                <div class="location-item-title">${place.name}</div>
                <div class="location-item-addr">${place.address}</div>
                <span class="cat-tag" style="background:${meta.color};">${catLabel}</span>
            `;
            li.addEventListener("click", () => {
                mainMap.setView([place.lat, place.lng], 16, { animate: true });
                marker.openPopup();
            });
            listEl.appendChild(li);
        }
    });

    if (bounds.length > 1) {
        mainMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    } else if (bounds.length === 1) {
        mainMap.setView(bounds[0], 16);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadLayout();
    initContactForm();
});

window.addEventListener("load", initMainMap);