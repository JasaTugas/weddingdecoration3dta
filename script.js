// KONFIGURASI WEBSITE — ubah data ini sesuai usaha Anda.
const WHATSAPP_NUMBER = "6285281822720"; // format internasional tanpa + atau 0 di depan
const MAP_QUERY = "-6.2954854,106.4172906,17z"; // ganti dengan alamat lengkap atau koordinat usaha
const MAP_LABEL = "PC39+RW5 Pasanggrahan, Kabupaten Tangerang, Banten — lokasi usaha";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".package-order").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const packageName = link.dataset.package;
    const message = `Halo 3D Tenda Hajat, saya tertarik dengan ${packageName}. Mohon informasi fasilitas, harga, dan ketersediaan tanggal.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const type = document.getElementById("eventType").value;
  const date = document.getElementById("eventDate").value || "Belum ditentukan";
  const location = document.getElementById("eventLocation").value.trim() || "Belum ditentukan";
  const packageName = document.getElementById("packageChoice").value || "Belum menentukan";
  const details = document.getElementById("details").value.trim() || "-";
  const message = [
    "Halo 3D Tenda Hajat, saya ingin konsultasi/pemesanan.",
    "",
    `Nama: ${name}`,
    `Jenis acara: ${type}`,
    `Tanggal acara: ${date}`,
    `Lokasi: ${location}`,
    `Paket: ${packageName}`,
    `Kebutuhan tambahan: ${details}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  lightboxImage.src = item.dataset.image;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}));
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".section-head,.package-card,.occasion-image,.occasion-copy,.gallery-item,.contact-grid>div,.contact-form");
revealItems.forEach(el => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
    });
  }, {threshold: 0.12});
  revealItems.forEach(el => observer.observe(el));
} else revealItems.forEach(el => el.classList.add("visible"));

// Google Maps: peta awal hanya area Tangerang, bukan titik usaha terverifikasi.
const mapsFrame = document.getElementById("mapsFrame");
const mapsLink = document.getElementById("mapsLink");
if (mapsFrame && mapsLink) {
  mapsFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
  mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
  document.getElementById("mapLabel").textContent = MAP_LABEL;
}
