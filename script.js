// Smooth scroll dan efek sentuhan saat menu diklik
document.querySelectorAll(".menu-link").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    // Hapus highlight dari semua sections
    document
      .querySelectorAll("section")
      .forEach((sec) => sec.classList.remove("section-highlight"));

    // Tambahkan efek fade-in dan highlight pada section target
    target.style.opacity = "0";
    target.classList.add("section-highlight");
    setTimeout(() => {
      target.style.opacity = "1";
    }, 100);

    // Smooth scroll
    target.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Contoh alert untuk form kontak (bisa diganti dengan backend)
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Pesan Anda telah dikirim! Terima kasih.");
});
