// Prevent double-tap zoom on buttons
document.addEventListener('touchstart', function(e) {
    if (e.target.closest('.icon-btn, .link-card, .social-icon')) {
        e.preventDefault();
    }
}, { passive: false });

// Menu button functionality
// Redirect to main menu page when clicked
document.getElementById('menuBtn').addEventListener('click', function() {
    // adjust the URL below to point to your actual main menu if different
    window.location.href = 'https://profilwebsite.vercel.app/';
});

// Share button functionality
document.getElementById('shareBtn').addEventListener('click', function() {
    if (navigator.share) {
        navigator.share({
            title: '@robin_bibin_',
            text: 'Check out my profile!',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        alert('Share not supported on this browser');
    }
});

// Link card click handlers
document.querySelectorAll('.link-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (e.target !== e.currentTarget.querySelector('.link-menu')) {
            console.log('Link clicked:', this.querySelector('.link-text').textContent);
        }
    });
});

// Social icon functionality
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const title = this.getAttribute('title');
        console.log('Social clicked:', title);
    });
});

// Responsive orientation change handler
window.addEventListener('orientationchange', function() {
    document.body.style.opacity = '0.5';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 300);
});

// Handle viewport resize for smooth transitions
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        console.log('Viewport resized');
    }, 250);
});

// Order form submission – redirect to WhatsApp with message
document.getElementById('orderForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.name.value.trim();
    const tempat = this.tempat.value.trim();
    const lokasi = this.lokasi.value.trim();
    const tanggal = this.tanggal.value;
    const waktu = this.waktu.value;

    if (!name || !tempat || !lokasi || !tanggal || !waktu) {
        alert('Semua kolom harus diisi.');
        return;
    }

    const adminNumber = '6281234567890'; // ganti dengan nomor admin yang benar
    const message =
        `Pemesanan Paket Dua:%0aNama: ${name}%0aTempat: ${tempat}%0aLokasi: ${lokasi}%0aTanggal: ${tanggal}%0aWaktu: ${waktu}`;

    window.location.href = `https://wa.me/${"+6281249132140"}?text=${message}`;
});