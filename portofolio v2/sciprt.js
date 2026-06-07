// Efek Scroll Header (mengubah opasitas saat scroll)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-[#080808]/90', 'shadow-2xl');
    } else {
        nav.classList.remove('bg-[#080808]/90', 'shadow-2xl');
    }
});

// Animasi sederhana untuk memunculkan elemen saat scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, observerOptions);

// Tambahkan class awal untuk elemen yang ingin dianimasikan
document.querySelectorAll('section').forEach(section => {
    section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(section);
});