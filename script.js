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
    {
        category: "tempat-menarik",
        name: "Muzium Beruas",
        lat: 4.5013,
        lng: 100.7802,
        address: "Jalan Besar, 32700 Beruas",
        phone: "05-674 0160",
        hours: "Isnin - Ahad: 10:00 pagi - 5:00 petang (Jumaat: 10:00 pagi - 12:15 tengahari, 2:45 petang - 5:00 petang)",
        url: "https://maps.app.goo.gl/L5HXkYYhL6Tja1xC7",
        image: "images/muziumberuas.jpg"
    },
    {
        category: "tempat-menarik",
        name: "Air Terjun Ulu Licin",
        lat: 4.5261,
        lng: 100.7817,
        address: "Air Terjun Ulu Licin, Beruas",
        phone: "012-545 6488",
        url: "https://maps.app.goo.gl/ZAHN2T4CryUhqT9U9",
        image: "images/ululicin.jpg"
    },
    {
        category: "tempat-menarik",
        name: "Beruas Street Art (Mural Walk)",
        lat: 4.5013,
        lng: 100.7817,
        address: "Lorong Inderawati, Beruas",
        url: "https://maps.app.goo.gl/c3bk4r4K4oqqKz2h6",
        image: "images/mural.jpg"
    },
    {
        category: "tempat-menarik",
        name: "Dataran Gangga Negara",
        lat: 4.5013,
        lng: 100.7813,
        address: "32700 Beruas, Perak",
        url: "https://maps.app.goo.gl/EmXU45PJV5L5dxD19",
        image: "images/gangganegara.jpg"
    },
    {
        category: "tempat-menarik",
        name: "Dataran Beruas",
        lat: 4.5018,
        lng: 100.7806,
        address: "32700 Beruas, Perak",
        url: "https://maps.app.goo.gl/pQN5LhmkfCSDPrcD6",
        image: "images/dataranberuas.jpg"
    },

    // Makanan
    {
        category: "makanan",
        name: "Rumah Makan Opah Zah Beruas",
        lat: 4.5014901,
        lng: 100.7847246,
        address: "Belakang Masjid As Saadah, Jalan Kg Tersusun",
        phone: "012-541 3025",
        hours: "11:00 am - 6:30 pm (Isnin - Sabtu)",
        url: "https://www.google.com/maps/place/Rumah+Makan+Opah+Zah+Beruas/@4.5014901,100.7847246,17z",
        image: "images/opahzah.jpg"
    },
    {
        category: "makanan",
        name: "Leybor Kitchen",
        lat: 4.5018093,
        lng: 100.7804817,
        address: "Dataran Beruas, Jalan Pejabat Penghulu",
        phone: "017-507 8250",
        hours: "6:00 pm - 10:15 pm (Setiap Hari)",
        url: "https://www.google.com/maps/place/Leybor+Kitchen/@4.5018093,100.7804817,17z",
        image: "images/leybor-kitchen.jpg"
    },
    {
        category: "makanan",
        name: "Kedai Abg Mee & Burger Kampung",
        lat: 4.5036784,
        lng: 100.7422933,
        address: "Kampung Che Putih, Jalan Taiping",
        phone: "013-515 6149",
        hours: "9:00 am - 12:00 am (Isnin - Sabtu)",
        url: "https://www.google.com/maps/place/Kedai+Abg+Mee+Kg+Che+Puteh+%26+Burger+Kampung/@4.5036784,100.7422933,17z",
        image: "images/burgerkampung.jpg"
    },
    {
        category: "makanan",
        name: "Kedai Makan Makteh Siah",
        lat: 4.4926147,
        lng: 100.7922940,
        address: "Lot 7991 Kg Paya Takung",
        phone: "013-501 3804",
        hours: "7:00 am - 3:00 pm (Setiap Hari)",
        url: "https://www.google.com/maps/place/Kedai+Makan+Makteh+Siah/@4.4926147,100.792294,17z",
        image: "images/maktehsiah.jpg"
    },
    {
        category: "makanan",
        name: "Restoran Asam Pedas (Che Puan Odah)",
        lat: 4.5007229,
        lng: 100.7806834,
        address: "No 14, Jalan Besar, Beruas",
        phone: "017-324 8116",
        hours: "12:00 pm - 11:30 pm (Setiap Hari)",
        url: "https://www.google.com/maps/place/Restoran+Asam+Pedas+(Che+Puan+Odah+Legacy)/@4.5007229,100.7806834,17z",
        image: "images/asampedas.jpg"
    },
    {
        category: "makanan",
        name: "ADAM BURGER Beruas",
        lat: 4.4990659,
        lng: 100.7880091,
        address: "3, Jalan Parit, Beruas",
        phone: "019-515 7537",
        hours: "5:00 pm - 11:00 pm (Setiap Hari)",
        url: "https://www.google.com/maps/place/ADAM+BURGER+Beruas/@4.4990659,100.7880091,17z",
        image: "images/adamburger.jpg"
    },
    {
        category: "makanan",
        name: "Tekak Haus by Shazam Desserts",
        lat: 4.5023892,
        lng: 100.7805893,
        address: "No 3, Jalan Kg Kilang",
        phone: "016-611 8580",
        hours: "10:00 am - 5:00 pm (Selasa - Ahad)",
        url: "https://www.google.com/maps/place/Tekak+Haus+by+Shazam+Desserts/@4.5023892,100.7805893,17z",
        image: "images/tekakhaus.jpg"
    },
    {
        category: "makanan",
        name: "NZ Kopitiam",
        lat: 4.5023672,
        lng: 100.7805866,
        address: "3, Laluan Anggerik 1, Beruas",
        phone: "010-281 0919",
        hours: "3:00 pm - 10:00 pm (Setiap Hari)",
        url: "https://www.google.com/maps/place/NZ+Kopitiam/@4.5023672,100.7805866,17z",
        image: "images/nzkopitiam.jpg"
    },
    {
        category: "makanan",
        name: "Warung Zarinah Nasi Lemak Berlauk",
        lat: 4.5023006,
        lng: 100.7806020,
        address: "No 1, Gerai, Jalan Kampung Kilang",
        phone: "011-7249 8957",
        hours: "5:00 pm - 12:00 am (Khamis - Selasa)",
        url: "https://www.google.com/maps/place/Warung+Zarinah+Nasi+Lemak+Berlauk/@4.5023006,100.780602,17z",
        image: "images/warungzarinah.jpg"
    },
    {
        category: "makanan",
        name: "Jee Mart Café",
        lat: 4.4998,
        lng: 100.7855,
        address: "Lot 2241, Jalan Parit, Beruas",
        phone: "010-252 6878",
        hours: "10:00 am - 10:00 pm (Setiap Hari)",
        url: "https://maps.app.goo.gl/Lu4ZcEw2bcbqFTEg8",
        image: "images/jeemart.jpg"
    },

    // Penginapan
    {
        category: "penginapan",
        name: "Homestay JZ",
        lat: 4.4985,
        lng: 100.7790,
        address: "Kampung Kota, 32700 Beruas",
        phone: "019-418 2006",
        url: "https://maps.app.goo.gl/o4BCi4isrQGJZmsX8",
        image: "images/homestayjz.jpg"
    },
    {
        category: "penginapan",
        name: "Homestay D'Kebun Bruas",
        lat: 4.5060,
        lng: 100.7680,
        address: "Jalan Taiping, Kampung Changkat",
        phone: "012-284 5051",
        url: "https://maps.app.goo.gl/K3ADUAHkvmARfgfp9",
        image: "images/homestaydkebun.jpg"
    },
    {
        category: "penginapan",
        name: "Homestay Pehuma @ Beruas",
        lat: 4.5243,
        lng: 100.8536,
        address: "Ladang KOOP Pehuma, Kg Buruk Bakul",
        phone: "010-973 0454",
        url: "https://maps.app.goo.gl/a3bkr1dhUj5vMwpA6",
        image: "images/homestaypehuma.jpg"
    },
    {
        category: "penginapan",
        name: "Roomstay Masjid As-Saadah",
        lat: 4.5018,
        lng: 100.7842,
        address: "Masjid As-Saadah, Beruas",
        phone: "012-452 5915",
        url: "https://maps.app.goo.gl/9zPLx5TFhFCoj7Qr9",
        image: "images/roomstay.jpg"
    },

    // Kemudahan
    {
        category: "kemudahan",
        name: "Pasar Awam Beruas",
        lat: 4.5017,
        lng: 100.7807,
        address: "32700 Beruas, Perak",
        hours: "Pasar Pagi - Setiap Hari & Pasar Malam - Rabu",
        url: "https://maps.app.goo.gl/4FoWAAcTFhkWueaz6",
        image: "images/pasarawam.jpg"
    },
    {
        category: "kemudahan",
        name: "Stesen Minyak Shell",
        lat: 4.5005,
        lng: 100.7818,
        address: "Jalan Besar 42, Beruas",
        phone: "05-674 0116",
        hours: "6:30 am - 10:00 pm (Setiap Hari)",
        url: "https://maps.app.goo.gl/YB9ZiZJJDwJVcgDX7",
        image: "images/shellberuas.jpg"
    },
    {
        category: "kemudahan",
        name: "Stesen Minyak FIVE",
        lat: 4.5004,
        lng: 100.7831,
        address: "32700 Beruas, Perak",
        hours: "7:00 am - 9:00 pm (Setiap Hari)",
        url: "https://maps.app.goo.gl/LHj5RSMgutinTQNRA",
        image: "images/fiveberuas.jpg"
    },
    {
        category: "kemudahan",
        name: "ATM BSN Beruas",
        lat: 4.5006,
        lng: 100.7824,
        address: "55, Jalan Besar, Beruas",
        phone: "05-674 9860",
        url: "https://maps.app.goo.gl/ZQVzGtaixR11yvqf9",
        image: "images/atmberuas.jpg"
    },
    {
        category: "kemudahan",
        name: "Klinik Kesihatan Beruas",
        lat: 4.4976,
        lng: 100.7890,
        address: "Jalan Besar Bruas Manjung",
        phone: "05-674 9333",
        hours: "Isnin - Jumaat: 8:00 am - 1:00 pm, 2:00 pm - 5:00 pm & Sabtu - Ahad: 8:00 am - 12:00 pm",
        url: "https://maps.app.goo.gl/fdHk1XRg82EVerRG6",
        image: "images/klinikberuas.jpg"
    },
    {
        category: "kemudahan",
        name: "Masjid As-Saadah",
        lat: 4.5006,
        lng: 100.7842,
        address: "32700 Beruas, Perak",
        phone: "03-8886 4000",
        url: "https://maps.app.goo.gl/9zPLx5TFhFCoj7Qr9",
        image: "images/masjidsaadah.jpg"
    },
    {
        category: "kemudahan",
        name: "Masjid Al Qadim (Masjid Lama)",
        lat: 4.4959,
        lng: 100.7904,
        address: "32700 Beruas, Perak",
        phone: "05-348 6121",
        url: "https://maps.app.goo.gl/66MCPKuJsNjhWR2L9",
        image: "images/masjidqadim.jpg"
    }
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
        const imageHtml = place.image
            ? `<img class="map-popup-img" src="${place.image}" alt="${place.name}" onerror="this.style.display='none'">`
            : "";

        const phoneHtml = place.phone
            ? `<div class="map-popup-meta">📞 <a href="tel:${place.phone.replace(/[^0-9+]/g, "")}">${place.phone}</a></div>`
            : "";

        const hoursHtml = place.hours
            ? `<div class="map-popup-meta">🕒 ${place.hours}</div>`
            : "";

        const marker = L.circleMarker([place.lat, place.lng], {
            radius: 8,
            fillColor: meta.color,
            color: "#ffffff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9
        }).addTo(markerLayer);

        marker.bindPopup(`
            ${imageHtml}
            <div style="margin-bottom:4px;">
                <span class="cat-tag" style="background:${meta.color};">${catLabel}</span>
            </div>
            <div class="map-popup-title">${place.name}</div>
            <div class="map-popup-address">${place.address}</div>
            ${phoneHtml}
            ${hoursHtml}
            <a class="map-popup-link" href="${place.url}" target="_blank" rel="noopener noreferrer">${btnLabel}</a>
        `);

        bounds.push([place.lat, place.lng]);

        if (listEl) {
            const li = document.createElement("li");
            li.className = "location-item";
            li.innerHTML = `
                <div class="location-item-title">${place.name}</div>
                <div class="location-item-addr">${place.address}</div>
                ${place.phone ? `<div class="location-item-meta">📞 ${place.phone}</div>` : ""}
                ${place.hours ? `<div class="location-item-meta">🕒 ${place.hours}</div>` : ""}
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