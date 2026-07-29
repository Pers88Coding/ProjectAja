# Taman Nasional Way Kambas (TNWK) — Landing Page

Landing page promosi wisata **Taman Nasional Way Kambas** — website statis,
single-page, responsive, dibangun dengan **HTML5, CSS3, dan Vanilla JavaScript**
(tanpa framework, tanpa backend, tanpa database).

## Cara Menjalankan

1. Clone atau download repositori ini.
2. Buka file `index.html` langsung di browser modern (Chrome, Firefox, Edge).
3. Tidak perlu `npm install` atau build tool apapun.

Atau jalankan via local server (recommended untuk menghindari CORS issues pada beberapa browser):

```bash
# Python 3
python -m http.server 8000

# Atau dengan PHP
php -S localhost:8000
```

Lalu buka `http://localhost:8000`.

## Struktur File

```
/
├── index.html          # Halaman utama (semua konten)
├── css/
│   └── style.css       # Semua styling (CSS3, Grid, Flexbox, animasi)
├── js/
│   └── main.js         # Semua interaksi (Vanilla JS, ES5 syntax)
├── assets/
│   └── images/         # Folder untuk gambar (placeholder dari picsum.photos)
├── .gitignore
└── README.md
```

## Fitur

- **Responsive Mobile-First:** Breakpoint 375px / 768px / 1024px / 1440px
- **11 Sections:** Hero, Tentang, Konservasi, Flora & Fauna, Aktivitas, Galeri, Info Kunjungan, Testimoni, CTA + Kontak, Footer
- **Animasi Modern:** Scroll-reveal (IntersectionObserver), smooth scroll, navbar glassmorphism, card hover effects
- **Lightbox Galeri:** Custom vanilla JS lightbox dengan keyboard navigasi (← → ESC)
- **Form Kontak:** Validasi client-side dengan regex email, honeypot anti-bot, sanitasi input (textContent, bukan innerHTML)
- **Aksesibilitas:** Skip link, semantic HTML, aria-label, focus trap di lightbox, prefers-reduced-motion
- **Keamanan:** Content-Security-Policy meta tag, rel="noopener noreferrer", HTTPS-only resources, tidak ada inline event handler

## Catatan Keamanan

1. **Validasi form adalah client-side** dan BUKAN pengganti validasi server-side.
   Karena tidak ada backend, form diarahkan ke Formspree (layanan pihak ketiga via HTTPS).
2. Gambar menggunakan placeholder dari picsum.photos (HTTPS). Ganti dengan gambar asli
   di folder `assets/images/` untuk production.
3. Google Maps embed menggunakan `referrerpolicy="no-referrer-when-downgrade"`.
4. Semua link eksternal menggunakan `rel="noopener noreferrer"`.
5. Content-Security-Policy membatasi sumber script/style/font ke domain tepercaya.

## Sumber Data

Konten dan fakta berdasarkan:
- SK Menteri Kehutanan mengenai penetapan Taman Nasional Way Kambas
- Data publikasi ilmiah dan sumber resmi pemerintah
- Informasi dari Pusat Latihan Gajah (PLG) TNWK

Testimoni pengunjung adalah **ilustrasi** dan bukan data wawancara riil.

## Kredit

- **Font:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **Placeholder Images:** [picsum.photos](https://picsum.photos)
- **Form Backend:** [Formspree](https://formspree.io)
- **Peta:** [Google Maps](https://maps.google.com)
- **Ikon:** Inline SVG

---

*Website demo — tidak terafiliasi langsung dengan instansi pemerintah.*
