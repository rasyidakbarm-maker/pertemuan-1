# Kopi Kampung — Website Profil UMKM Batang

Website profil UMKM **Kopi Kampung** (Batang, Jawa Tengah) yang dibangun secara bertahap menggunakan HTML5 semantik, CSS3 (design tokens, Flexbox/Grid, tema terang & gelap), JavaScript ES6+ (DOM, Constraint Validation API, `localStorage`, Fetch API & ES Module), serta *selective UI polishing* dengan Bootstrap 5 dan Bootstrap Icons.

---

## Tautan Proyek

- **Repository GitHub:** https://github.com/rasyidakbarm-maker/pertemuan-1
- **Live Website (GitHub Pages):** https://rasyidakbarm-maker.github.io/pertemuan-1/

---

## Struktur Halaman

| Halaman | File | Fungsi Utama |
|:---|:---|:---|
| **Beranda** | `index.html` | Hero section, tombol promo interaktif, kartu produk unggulan dinamis, kartu testimoni pelanggan (Bootstrap Card & Grid), jam buka, lokasi, dan kontak singkat. |
| **Tentang Kami** | `tentang.html` | Profil usaha UMKM, cerita kemitraan petani kopi lokal Batang, dokumentasi foto barista, dan pemutar audio sambutan lengkap dengan transkrip teks. |
| **Galeri Produk** | `galeri.html` | Galeri visual menu dengan gambar responsif (`srcset` dan `sizes`), badge menu baru, harga, dan tautan pemesanan cepat. |
| **Katalog Produk** | `produk.html` | Ringkasan statistik menu, filter kategori dinamis berbasis data Fetch API (`data/products.json`), kartu produk Bootstrap, tabel daftar harga dinamis, dan Accordion FAQ interaktif. |
| **Kontak & Preferensi** | `kontak.html` | Formulir kontak dengan Constraint Validation API, pesan error aksesibel, manajemen fokus otomatis, preview ringkasan data, serta panel preferensi/newsletter ringan berbasis `localStorage`. |

---

## Fitur Utama

1. **HTML5 Semantik & Aksesibilitas (WAI-ARIA):**
   - Struktur landmark lengkap (`header`, `nav`, `main`, `section`, `article`, `footer`), `aria-current="page"`, navigasi keyboard (`:focus-visible`, tombol `Escape` untuk menu mobile), serta `role="alert"` / `role="status"` / `aria-live` pada validasi formulir dan status katalog.
2. **Desain Sistem & Responsive Layout:**
   - Variabel CSS kustom (`:root` & `[data-theme="dark"]`), Grid/Flexbox, serta integrasi selektif Bootstrap 5.3.3 (`container`, `row`, `col-md-*`, `.card`, `.btn`, `.accordion`) dan Bootstrap Icons 1.11.3 dengan custom CSS brand yang tetap terjaga.
3. **Katalog Dinamis via Fetch API (`js/catalog-api.js` & `data/products.json`):**
   - Pemuatan data produk secara asinkron dengan `async/await`, pengecekan `response.ok` & HTTP status, filter kategori (*Semua*, *Kopi Hitam*, *Cold Brew*, *Kopi Susu*, *Makanan*), serta 4 kondisi UI (*Loading State* dengan spinner, *Success State*, *Empty State*, dan *Error State* dengan tombol *Coba Lagi*).
4. **Validasi Formulir & Penyimpanan Lokal (`js/form.js` & `js/newsletter.js`):**
   - Validasi klien real-time (`blur`, `input`, `focusout`, `submit`) memakai Constraint Validation API (`checkValidity`, `setCustomValidity`, `reportValidity`), penyortiran fokus ke field invalid pertama sesuai urutan DOM, serta penyimpanan preferensi non-sensitif ke `localStorage` dengan `JSON.stringify` dan `JSON.parse` di dalam blok `try...catch`.

---

## Struktur Folder

```text
website_kopi_kampung/
├── asset/
│   ├── audio/
│   │   └── cerita-umkm.ogg
│   ├── americano.jpg
│   ├── cold-brew-aren.jpg
│   ├── kopi-susu.jpg
│   ├── kopi-tubruk-320.jpg
│   ├── kopi-tubruk-640.jpg
│   ├── kopi-tubruk.jpg
│   └── pukaya.jpg
├── css/
│   └── style.css
├── data/
│   └── products.json
├── js/
│   ├── app.js
│   ├── catalog-api.js
│   ├── form.js
│   ├── newsletter.js
│   └── script.js
├── galeri.html
├── index.html
├── kontak.html
├── produk.html
├── tentang.html
└── README.md
```

---

## Cara Menjalankan Secara Lokal

Karena `produk.html` menggunakan ES Module (`type="module"`) dan `fetch("data/products.json")`, jalankan proyek melalui web server lokal (bukan `file://`) agar terhindar dari pemblokiran CORS browser:

1. Clone repositori:
   ```bash
   git clone https://github.com/rasyidakbarm-maker/pertemuan-1.git
   cd pertemuan-1
   ```
2. Jalankan dengan salah satu web server lokal berikut:
   - Ekstensi **Live Server** di VS Code (klik kanan `index.html` -> *Open with Live Server*), atau
   - Server lokal lainnya, misalnya `npx serve .` atau PHP built-in server (`php -S localhost:8000`).
3. Buka `http://localhost:PORT/` di browser.

---

## Ringkasan Final QA (P15)

- **W3C HTML Validator:** Seluruh 5 halaman (`index.html`, `tentang.html`, `galeri.html`, `produk.html`, `kontak.html`) lolos dengan **0 error**.
- **W3C CSS Validator (`css/style.css`):** Valid (`0 error`).
- **Aksesibilitas & Keyboard Check:** Navigasi tab, focus ring terlihat jelas, menu hamburger mendukung tombol `Escape`, serta error formulir otomatis memindahkan fokus ke elemen invalid pertama.
- **DevTools Audit:** Network request `data/products.json` berstatus `200 OK`, `localStorage` terisi & terhapus bersih saat diuji, dan Console bersih dari error tak tertangani.

---

&copy; 2026 **Kopi Kampung** — UMKM Batang, Jawa Tengah. Dibuat oleh Rasyid Akbar Maulana.
