document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. SISTEM FILTER PROYEK
    // ==========================================
    const filterButtons = document.querySelectorAll(".btn-filter");
    const projectItems = document.querySelectorAll(".project-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Ubah status aktif pada tombol
            document.querySelector(".btn-filter.active").classList.remove("active");
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            // Logika menyembunyikan/menampilkan proyek
            projectItems.forEach(item => {
                if (filterValue === "all" || item.classList.contains(filterValue)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // ==========================================
    // 2. VALIDASI FORM INPUT
    // ==========================================
    const contactForm = document.getElementById("contactForm");
    const messageInput = document.getElementById("message");
    const errorMessage = document.getElementById("error-message");

    contactForm.addEventListener("submit", (event) => {
        // Cek jika input kosong atau hanya berisi spasi
        if (messageInput.value.trim() === "") {
            // Mencegah form melakukan refresh halaman
            event.preventDefault(); 
            
            // Tampilkan pesan error berwarna merah
            errorMessage.textContent = "Pesan tidak boleh kosong! Silakan isi terlebih dahulu.";
            errorMessage.style.display = "block";
        } else {
            // Jika valid, biarkan form terkirim (atau tampilkan alert sukses)
            errorMessage.style.display = "none";
            alert("Pesan berhasil dikirim! (Simulasi)");
        }
    });
});