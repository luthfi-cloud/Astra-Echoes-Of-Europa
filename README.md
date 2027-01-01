# ASTRA: ECHOES OF EUROPA — V3.5.1 (The Echoes Beneath)

Game eksplorasi luar angkasa 3D berbasis web menggunakan **Three.js** (`0.160.0` pinned ES Module CDN, tanpa Node.js, tanpa npm, tanpa proses build). Seluruh file sumber berada langsung di **root** repository dan siap dijalankan di **GitHub Pages**.

## Pembaruan Utama V3.5.1 — THE ECHOES BENEATH

- **Indikator Versi Terpadu (`ASTRA V3.5.1`)**: Selalu tampil di kanan atas pada menu utama, gameplay, dan menu jeda melalui satu konstanta `GAME_VERSION`.
- **Cerita Utama 10 Episode (`STORY_EPISODES`)**:
  1. *Arrival: The Silent Europa*
  2. *Dead Frequency*
  3. *Below The Ice*
  4. *Signs of Life*
  5. *Lost Expedition*
  6. *The Deep Laboratory*
  7. *The Resonance*
  8. *The Living Architecture*
  9. *The Last Transmission*
  10. *First Contact* — dengan 3 pilihan ending berbeda: **HARMONY**, **SILENCE**, dan **CONTACT**, plus mode **Post-Story** untuk eksplorasi bebas setelah tamat.
- **6 Karakter Unik & Rigging 3D Detail**:
  - **Dr. Mara Voss** (Chief Scientist — command tablet)
  - **Tomas Rhee** (Chief Engineer — kunci inggris/perkakas)
  - **Dr. Sanaa Okafor** (Astrobiologist — tabung sampel bioluminesens)
  - **Dr. Ilya Petrov** (Geologist — bor inti es)
  - **Jun Park** (Communications Officer — headset & radio)
  - **Dr. Elias Vale** (Pemimpin EUROPA-01 di shelter bawah laut Deep Research Facility)
- **Overhaul Detail Model 3D (Multi-Part Procedural PBR)**:
  - **Astronot Pemain**: Helm anatomis dengan collar ring & visor reflektif, lampu dahi, antena, modul dada berindikator, sabuk utilitas, bahu pauldron, lengan/kaki bersendi dengan sarung tangan EVA, scanner optik genggam, ransel oksigen tabung ganda lengkap dengan katup & selang.
  - **5 Organisme Alien 3D**: Siluet & anatomi biologis berbeda (ubur-ubur bioluminesens bertentakel, makhluk akuatik mirip pari bersirip, klaster mineral-biologis, koloni spora mikroskopis, dan entitas kisi resonansi geometris).
  - **9 Modul Markas Multi-Part**: Habitat, Lab, Oxygen Generator, Energy Generator, Storage, Communication Tower (dengan parabola & strobo), Vehicle Garage, Observation Dome (kaca geodesik), dan Landing Pad oktagonal berlampu.
  - **Subsurface Architecture**: Ancient Structure dengan 6 monolit ber-cincin rune, 2 cincin berlawanan arah & nexus crystal berdenyut; Deep Research Facility dengan meja konsol 3 monitor miring, rak server, dan kubah shelter kaca untuk Dr. Elias Vale.
- **Story UI & Save System V5**: Story Tracker HUD, Cutscene Overlay dengan Skip, Dialogue/Subtitle Bar (atur ukuran teks & kecepatan ketik), Arsip Cerita (`10 Episode`, `Karakter`, `Audio Log`, `Ending & Teks`), serta migrasi otomatis `localStorage` (`SAVE_VERSION = 5`) tanpa menghapus progres V1–V3.5.

## Fitur V3.5 / V3.1 / V3.0 / V2.0 yang Dipertahankan

- **Real-Time FPS Counter**: Di tengah atas, diperbarui tiap 500ms tepat setelah `renderer.render()`, kode warna hijau (≥50) / kuning (30–49) / merah (<30), reset pada `visibilitychange`, dan opsi toggle di Pengaturan (default ON).
- **Living Europa & Subsurface**: Survival lingkungan (O2, suhu, energi, radiasi, kondisi), Laboratorium Riset (6 stasiun), Base Building, Equipment Upgrade, Codex berkategori, 6 wilayah permukaan + 4 zona bawah permukaan.
- **Kendaraan, Drone & Grafis V3.1**: Pesawat Astra-02, Mode Orbit, Europa Rover 6 roda, Research Drone, terrain fractal noise, PBR + `PMREMGenerator`, GLSL sky dome + Jupiter, kabut volumetrik, GPU particle shader, dan radial CSS motion blur.
- **Customizable Mobile Controls (V2.0)**: Drag & drop, preset, slider ukuran/posisi/transparansi/sensitivitas, dan live preview.

## Struktur Repository (Root Saja, Tanpa Folder)

- `index.html` — Struktur halaman, HUD, FPS Counter, Story Tracker, Dialogue Bar, Cutscene Overlay, Story Hub Modal, Ending Modal, dan kontrol mobile.
- `style.css` — Tampilan futuristik responsif portrait/landscape serta styling V3.5.1.
- `game.js` — Seluruh logika 3D, model multi-part, cerita 10 episode, karakter, organisme, survival, laboratorium, base building, kendaraan, audio prosedural, dan penyimpanan.
- `README.md` — Dokumentasi proyek dan panduan menjalankan di GitHub Pages.

## Cara Menjalankan

```bash
python3 -m http.server 8000
```

Atau unggah keempat file langsung ke root branch `main` repository GitHub lalu aktifkan **Settings → Pages → Branch: main / (root)**.
