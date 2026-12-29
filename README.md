# ASTRA: ECHOES OF EUROPA

Game eksplorasi luar angkasa 3D berbasis web menggunakan **Three.js** (tanpa Node.js, tanpa npm, tanpa proses build). Seluruh model 3D, tekstur prosedural, efek partikel, dan audio dihasilkan langsung melalui kode sehingga dapat dijalankan langsung di **GitHub Pages**.

## Fitur Utama

- **Dunia 3D Europa**: Permukaan es dengan variasi ketinggian, kawah, pegunungan es di kejauhan, kristal es bercahaya, batuan alami (*instanced*), pesawat pendarat **Astra-02**, fasilitas penelitian terbengkalai dengan pintu otomatis, menara sinyal misterius, bintang, partikel salju, dan planet **Jupiter** di langit.
- **Karakter Astronot 3D**: Model artikulasi lengkap (helm, kaca pelindung, baju antariksa, tabung oksigen ganda, lengan, tangan, kaki, sepatu) dengan animasi *idle*, berjalan, berlari, dan melompat.
- **Kontrol Desktop & Mobile**:
  - **Desktop**: `WASD` / tombol panah untuk bergerak, seret mouse untuk memutar kamera, `Shift` untuk berlari, `Space` untuk melompat, `E` untuk berinteraksi, `ESC` untuk jeda.
  - **Mobile**: Joystick virtual, area sentuh kanan untuk kamera, serta tombol interaksi, lari, dan lompat.
- **Misi Utama — *THE LOST SIGNAL***:
  1. Periksa area pendaratan dan beacon pesawat.
  2. Temukan dan pindai 5 titik anomali.
  3. Buka gerbang Fasilitas Penelitian melalui panel kontrol.
  4. Akses Terminal Penelitian dan pesan holografik ekspedisi *Astra-01*.
  5. Aktifkan Menara Sinyal untuk menyelesaikan misteri Europa.
- **Audio Prosedural (Web Audio API)**: Angin luar angkasa, langkah kaki di atas es, efek pemindai, suara pintu hidrolik, terminal, dan penyelesaian misi dengan kontrol volume & *mute*.
- **Sistem Simpan (`localStorage`)**: Menyimpan progres misi, anomali yang dipindai, status fasilitas, pengaturan kualitas grafik (*Low* / *High*), serta audio secara otomatis.

## Struktur Repository

Seluruh file berada langsung di root repository tanpa folder tambahan:

- `index.html` — Struktur halaman, HUD, menu utama, kontrol mobile, dan fallback error CDN.
- `style.css` — Desain UI futuristik minimalis dan tata letak responsif.
- `game.js` — Seluruh logika game, dunia 3D, karakter, fisika, misi, audio, dan save system (ES Module).
- `README.md` — Dokumentasi proyek dan panduan publikasi.

## Cara Menjalankan Secara Lokal

Karena `game.js` dimuat sebagai ES Module, jalankan melalui server HTTP sederhana (jangan dibuka langsung dengan `file://`):

```bash
python3 -m http.server 8000
```

Kemudian buka `http://localhost:8000` di browser modern (Chrome, Edge, Firefox, atau browser Android yang mendukung WebGL).

## Cara Mempublikasikan ke GitHub Pages

1. Buat repository baru di GitHub dan unggah tepat keempat file (`index.html`, `style.css`, `game.js`, `README.md`) langsung ke **root** repository.
2. Buka tab **Settings** → **Pages**.
3. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat hingga GitHub Pages menampilkan URL publik game Anda.
