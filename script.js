

// 1) Menampilkan tahun otomatis di footer
document.getElementById("tahun").textContent = new Date().getFullYear();

// 2) Tombol menu untuk tampilan HP (buka/tutup navigasi)
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// 3) Tutup menu otomatis setelah salah satu link diklik (di HP)
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// 4) Lightbox: klik gambar galeri untuk memperbesar (zoom)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCap = document.getElementById("lightboxCap");
const lightboxClose = document.getElementById("lightboxClose");

function bukaLightbox(src, alt, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCap.textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // kunci scroll saat gambar besar terbuka
}

function tutupLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Pasang klik pada tiap gambar di galeri
document.querySelectorAll(".gallery img").forEach(function (img) {
  img.addEventListener("click", function () {
    const cap = img.closest("figure").querySelector("figcaption");
    bukaLightbox(img.src, img.alt, cap ? cap.textContent : "");
  });
});

// Tombol tutup
lightboxClose.addEventListener("click", tutupLightbox);

// Klik area gelap (di luar gambar) ikut menutup
lightbox.addEventListener("click", function (e) {
  if (e.target !== lightboxImg) tutupLightbox();
});

// Tombol Escape menutup
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") tutupLightbox();
});

// 5) Pesan sapaan di console (boleh dihapus)
console.log("Halaman CV berhasil dimuat. Semangat UTS! 🚀");
