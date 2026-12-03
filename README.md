# CYBERQUEST — Misi Penjaga Dunia Digital

Game asesmen Informatika berbasis website dengan dunia 3D orisinal dan karakter robot Byte. Materi: **Dampak Sosial Informatika & Keamanan Siber**. Bahasa Indonesia, cocok sebagai prototipe asesmen formatif siswa SMP akhir/SMA/SMK; materi dan tingkat kesulitan dapat disesuaikan oleh guru.

## Jalankan di VS Code

1. Ekstrak `CyberQuest-3D-Railway.zip`.
2. Buka folder **cyberquest** di Visual Studio Code (folder yang berisi `package.json`).
3. Pastikan Node.js versi 20 atau lebih baru sudah terpasang (Node.js 22 direkomendasikan).
4. Buka terminal VS Code dan jalankan:

```bash
npm install
npm run dev
```

5. Buka **http://localhost:3000** di Chrome, Edge, atau Firefox modern.
6. Untuk menghentikan server, tekan Ctrl+C. Untuk menjalankan produksi secara lokal: `npm start`.

Tidak perlu API key, database, Three.js dari CDN, login, atau layanan eksternal. Semua model 3D dibuat secara prosedural dalam JavaScript. WebGL dipakai jika tersedia; terdapat renderer perspektif CPU berbasis Canvas yang tetap menggambar geometri 3D jika WebGL tidak tersedia. Jika kedua mode grafis tidak tersedia, modul pembelajaran dan soal tetap dapat diakses dari log misi.

## Cara bermain

- Masukkan nama panggilan dan kelas, lalu mulai petualangan.
- Gunakan WASD/tombol panah, D-pad layar sentuh, atau ketuk penanda zona agar Byte berjalan otomatis. Tekan E atau tombol interaksi saat dekat penjaga.
- Log Misi bisa langsung membuka materi tanpa harus berjalan (alternatif akses).
- Buka tiga chip pengetahuan pada setiap zona untuk mengaktifkan tantangan.
- Jawab empat soal per zona. Setiap jawaban latihan menampilkan pembahasan.
- Kumpulkan 12 kristal energi dengan mendekati kristal emas. Setiap kristal menambahkan 5 XP.
- Selesaikan keempat zona untuk membuka Cyber Core: delapan soal penilaian akhir. Pembahasan muncul setelah semua soal dikirim.
- Buka Laporan Hasil Belajar; unduh CSV atau pilih Cetak/PDF (Save as PDF melalui dialog cetak browser).

## Materi dan asesmen

| Misi | Pendamping | Materi | Latihan |
| --- | --- | --- | --- |
| Kota Netizen | Nara | Manfaat dan risiko informatika, etika digital, verifikasi informasi, perundungan, hak cipta, kesenjangan akses | 4 soal |
| Hutan Data | Piko | Data pribadi, jejak digital, persetujuan, izin aplikasi | 4 soal |
| Pelabuhan Phishing | Bimo | Phishing, malware, respons insiden, jaringan publik | 4 soal |
| Benteng Keamanan | Kibo | Kata sandi unik, MFA, pembaruan, backup | 4 soal |
| Cyber Core | Byte | Penguatan konsep dari seluruh zona | 8 soal akhir |

Total: 12 chip materi, 16 soal latihan dengan umpan balik, 8 soal asesmen akhir.

**Penilaian:**
- Latihan benar: +25 XP per soal pada percobaan pertama.
- Asesmen akhir benar: +50 XP per soal.
- Kristal: +5 XP per kristal, hanya satu kali.
- Nilai akhir = pembulatan (jumlah benar dari 8 / 8 × 100). Contoh 7 benar = 88.
- XP adalah skor gamifikasi, tidak termasuk nilai asesmen akhir.
- Setiap misi memberikan lencana penyelesaian. Pengulangan latihan tidak mengubah skor percobaan pertama.
- Untuk siswa baru, buka Profil lalu pilih Mulai ulang semua progres. Unduh laporan siswa sebelumnya sebelum reset.
- Jawaban pada sesi kuis yang belum selesai tidak disimpan; selesaikan sesi sebelum menutup atau menyegarkan browser.

## Deploy ke Railway

Proyek ini menyertakan `Dockerfile`, `railway.json`, dan endpoint health check `/health`.

1. Buat repositori Git baru, misalnya `cyberquest-asesmen`. Masukkan **isi folder cyberquest** ke root repo (package.json, server.mjs, Dockerfile, folder public, dst.). Jangan masukkan ZIP atau node_modules sebagai satu-satunya file repo.
2. Push ke GitHub. Di Railway, buat service dari repository tersebut.
3. Build dapat menggunakan Dockerfile yang disertakan. Start command: `npm start`.
4. Server membaca variabel lingkungan `PORT` otomatis dan bind ke `0.0.0.0`. Tidak perlu mengisi PORT secara manual.
5. Aktifkan domain publik service jika ingin siswa mengakses melalui internet. Health check: `/health`. Buka URL deployment dan uji semua misi.
6. Jalankan `npm test` setelah perubahan untuk memastikan konten, skor dan server tetap berfungsi.

Konfigurasi telah diuji pada server lokal; deployment Railway sungguhan belum dilakukan. Layanan hosting dapat memiliki biaya sesuai akun dan paket Railway.

## Folder dan file

```text
cyberquest/
├── public/
│   ├── index.html    # Struktur UI game
│   ├── style.css     # Tampilan responsif desktop/mobile
│   ├── app.js        # Interaksi, modals, kuis, XP, progres, ekspor
│   ├── content.js    # Materi, bank soal, kunci, pembahasan
│   ├── world.js      # Mesin 3D WebGL + Canvas perspektif CPU
│   ├── model.js      # Fungsi perhitungan dan model data
│   └── favicon.svg   # Logo orisinal
├── tests/            # Pengujian otomatis Node.js
├── server.mjs        # HTTP server tanpa dependensi
├── package.json
├── package-lock.json
├── Dockerfile
├── railway.json
└── README.md
```

## Modifikasi materi dan fitur

Edit `public/content.js`. Setiap misi memiliki `facts` dan `questions`. Field `a` adalah indeks jawaban benar (0=A, 1=B, 2=C, 3=D), `why` adalah pembahasan. Pertahankan empat soal per misi dan delapan soal akhir kecuali kamu juga menyesuaikan model, UI, dan pengujian. Edit `public/style.css` untuk warna UI. Edit `public/world.js` untuk ornamen, posisi objek, dan model robot.

## Catatan privasi dan penggunaan kelas

Progres dan identitas disimpan di localStorage pada browser/perangkat yang sama. Data tidak dikumpulkan ke database pusat. Siswa dapat memakai nama panggilan. Guru dapat meminta siswa mengirim/menyerahkan CSV atau PDF secara manual. Jika browser menghapus penyimpanan, berganti profil, atau menggunakan perangkat lain, progres lama tidak otomatis muncul.

Karena penilaian dilakukan di sisi browser dan bank soal tersedia di kode, versi ini ditujukan untuk asesmen formatif, bukan ujian berisiko tinggi/tahan manipulasi. Untuk ujian sumatif dengan rekap guru otomatis, dibutuhkan server-side assessment, autentikasi siswa/guru, penyimpanan aman, dan kebijakan privasi yang sesuai.

## Pengujian

```bash
npm test
```

Pengujian: jumlah dan struktur materi/soal, syarat membuka asesmen, XP, nilai, percobaan pertama, ekspor CSV, PORT, endpoint kesehatan, serta penyajian aset. Alur empat misi dan asesmen akhir juga telah disimulasikan melalui antarmuka browser.
