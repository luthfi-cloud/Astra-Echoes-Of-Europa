# ASTRA: ECHOES OF EUROPA — V3.1 (Next-Gen Graphics Overhaul)

Game eksplorasi luar angkasa 3D berbasis web menggunakan **Three.js** (tanpa Node.js, tanpa npm, tanpa proses build). Seluruh file berada langsung di **root** repository dan siap dijalankan di **GitHub Pages**.

## Pembaruan Utama V3.0

- **Indikator Versi Terpadu (`ASTRA V3.1`)**: Selalu tampil di kanan atas pada menu utama, gameplay, dan menu jeda melalui satu konstanta `GAME_VERSION`.
- **Perluasan Dunia Europa (6 Wilayah)**:
  - **Situs Pendaratan** — Area awal pesawat Astra-02 & Europa Rover.
  - **Abandoned Research Outpost** — Kompleks penelitian dengan gerbang otomatis, hanggar kendaraan, terminal, dan hologram.
  - **Crystal Canyon** — Lembah es dengan kristal raksasa bercahaya & kamp penelitian.
  - **Massive Ice Crater** — Kawah es besar dengan komponen satelit dan sampel bioluminesens.
  - **Frozen Mountain Range** — Pegunungan es tinggi dengan stasiun puncak menghadap Jupiter.
  - **Mysterious Signal Zone** — Menara komunikasi, monolit asing, dan artefak resonansi.
- **Sistem Pesawat Astra-02 & Orbit Mode**: Masuk ke kokpit, nyalakan mesin, terbang melintasi Europa, mendarat kembali, atau masuk ke **Mode Orbit** untuk melihat bola Europa & Jupiter dari luar angkasa.
- **Europa Rover**: Kendaraan 6 roda dengan animasi roda, suspensi miring mengikuti terrain, lampu depan ON/OFF, indikator energi, toggle kamera, dan scanner onboard.
- **Research Drone**: Drone terbang dengan indikator baterai, jarak dari pemain, altitude, scanner udara, dan auto-recall.
- **Multi-Mode Scanner & Database Penelitian**: 5 mode (`ENV`, `MIN`, `ANM`, `STR`, `BIO`) yang menyimpan seluruh hasil pemindaian & penemuan ke database.
- **Peta Eksplorasi Interaktif (GPS & Waypoint)**: Zoom in/out, kabut wilayah (*fog of war*), penanda pemain/pesawat/rover/drone/anomali, dan klik untuk memasang waypoint.
- **Misi Utama + 7 Misi Sampingan**: Mempertahankan *The Lost Signal* dan menambahkan *The Abandoned Outpost*, *The Crystal Canyon*, *Lost Expedition*, *Rover Research*, *Unknown Signal*, *Orbital Investigation*, dan *The Hidden Structure*.
- **Cuaca Dinamis & Grafis 3 Tier**: `Cerah`, `Salju Ringan`, `Badai Es`, serta opsi kualitas **Low**, **Medium**, dan **High**.
- **Save System V3.0 + Migrasi Otomatis V2.0**: Menyimpan seluruh progres, kendaraan, penemuan, misi, pengaturan, dan tata letak kontrol kustom tanpa menghapus data V2.0 lama.
- **Customizable Mobile Controls (V2.0 Preserved)**: Drag & drop Pointer Events, preset (*Default*, *Compact*, *Comfortable*, *Custom*), slider ukuran per tombol, ukuran joystick, transparansi, jarak, sensitivitas, serta live preview.

## Struktur Repository (Root Saja, Tanpa Folder)

- `index.html` — Struktur halaman, HUD, mode kendaraan/orbit/drone, peta, database, dan kontrol mobile.
- `style.css` — Tampilan futuristik minimalis, responsif portrait/landscape, dan styling V3.0.
- `game.js` — Seluruh logika 3D, dunia, kendaraan, drone, misi, audio prosedural, dan penyimpanan.
- `README.md` — Panduan proyek dan publikasi GitHub Pages.

## Cara Menjalankan

Jalankan server lokal (karena `game.js` adalah ES Module):

```bash
python3 -m http.server 8000
```

Atau unggah langsung keempat file ke root branch `main` repository GitHub lalu aktifkan **Settings → Pages → Branch: main / (root)**.
