# Denah Rak Gudang

Aplikasi internal untuk melihat letak dan stok barang di rak gudang dalam tampilan 3D.

## Kebutuhan

- Node.js 20.19 atau lebih baru
- Git dan akun GitHub

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Struktur

- `src/` kode aplikasi
- `server/` data tiruan yang dipakai selama server asli belum siap
- `vite.config.js` konfigurasi dev server, termasuk API tiruan
- `video/` tempat menyimpan rekaman layar tes

## Kontrol

- Seret untuk memutar kamera, scroll untuk zoom
- Klik rak untuk melihat detail barang

---

# Tes Teknis: Denah Rak Gudang 3D

Terima kasih sudah mengikuti tahap ini. Tes ini berlangsung 60 menit dan direkam lewat layar. Kami tidak mencari jawaban sempurna. Kami ingin melihat cara kamu bekerja saat menghadapi aplikasi yang belum pernah kamu lihat.

## Sebelum hari tes

1. Siapkan salinan proyek ini di repo **private** milikmu sendiri. Ikuti langkah di bagian [Menyiapkan repo private](#menyiapkan-repo-private).
2. Jalankan `npm install`, lalu `npm run dev`, dan pastikan halamannya terbuka di browser. Kalau gagal, hubungi kami lewat WhatsApp atau Teams. Waktu instalasi tidak dihitung.
3. Siapkan perekam layar, misalnya OBS, Xbox Game Bar, QuickTime, atau Loom. Pastikan suara mikrofon ikut terekam, lalu coba rekam sebentar untuk memastikannya.
4. Jangan mengubah kode sebelum rekaman dimulai.

## Menyiapkan repo private

Jangan memakai tombol **Fork**. Fork dari repo publik tidak bisa dijadikan private, sehingga hasil kerjamu akan terlihat oleh kandidat lain.

1. Buat repo baru di https://github.com/new:
   - Nama bebas, misalnya `denah-rak-gudang`.
   - Pilih **Private**.
   - Jangan centang README, `.gitignore`, atau license, supaya repo-nya benar-benar kosong.
2. Salin proyek ini ke repo barumu. Ganti `USERNAME-KAMU` dan `NAMA-REPO` sesuai repo yang baru kamu buat:

   ```bash
   git clone https://github.com/ahmadaqib/RupaRaya-Candidate-Test.git denah-rak-gudang
   cd denah-rak-gudang
   git remote set-url origin https://github.com/USERNAME-KAMU/NAMA-REPO.git
   git push -u origin main
   ```

3. Tambahkan `ahmadaqib` sebagai collaborator: buka repo-mu di GitHub, lalu **Settings → Collaborators → Add people**, ketik `ahmadaqib`, lalu kirim undangan.
4. Buka repo-mu di GitHub dan pastikan semua file sudah ada dan statusnya **Private**.

## Aturan

1. Waktu kerja maksimal 60 menit, dihitung sejak rekaman dimulai.
2. Rekam seluruh layar, bukan satu jendela saja, dalam satu rekaman tanpa jeda dan tanpa edit.
3. Bicaralah sambil bekerja: apa yang kamu lihat, apa dugaanmu, dan kenapa kamu memilih langkah itu. Bahasa santai tidak masalah.
4. Kamu boleh memakai AI apa pun, mesin pencari, dan dokumentasi. Jendela AI yang kamu pakai harus terlihat di layar.
5. Tutup notifikasi, aplikasi chat, dan tab pribadi sebelum merekam.
6. Kalau waktu habis, berhenti dan ceritakan apa yang akan kamu kerjakan berikutnya. Pekerjaan yang belum selesai tidak otomatis berarti gagal.
7. Kalau ada permintaan yang menurutmu kurang jelas, pilih tafsiran yang paling masuk akal, sebutkan tafsiranmu di rekaman, lalu lanjutkan.
8. Selesaikan ketiga laporan terlebih dahulu. Kalau masih ada waktu, kamu boleh memperbaiki atau mengembangkan tampilan (UI) sesuai idemu, selama fitur yang sudah ada tetap berfungsi. Ceritakan alasannya di rekaman.

## Tentang aplikasi

Aplikasi ini dipakai tim gudang untuk melihat letak dan stok barang di rak. Developer sebelumnya sudah pindah ke proyek lain dan meninggalkan beberapa laporan dari pengguna. Kamu adalah developer baru yang melanjutkan pekerjaannya.

Laporan di bawah ditulis apa adanya oleh pengguna, bukan oleh developer.

## Laporan pengguna

### Laporan 1, dari Pak Hendra (kepala gudang)

> "Aplikasinya berat sekali, laptop saya sampai panas. Tolong dibuat lebih ringan. Tapi jangan sampai tampilannya jadi jelek atau raknya berkurang, kami perlu melihat semuanya."

### Laporan 2, dari Bu Sari (admin gudang)

> "Kadang data gudang yang muncul bukan yang saya pilih. Sepertinya dropdown-nya rusak. Saya sering pindah-pindah gudang dengan cepat untuk membandingkan, jadi tolong jangan dibuat lambat."

### Laporan 3, permintaan Pak Hendra

> "Saya mau ketik nama barang, lalu langsung dibawa ke raknya."

Urutan pengerjaan bebas. Tentukan sendiri mana yang menurutmu paling penting.

## Catatan dari developer sebelumnya

- "Ada error merah di console sejak awal, belum sempat saya cek. Mungkin itu sumber masalahnya."
- "Data diambil dari `src/api.js`. Server aslinya belum siap, jadi untuk sementara memakai data tiruan."

## Yang dikirim setelah tes

1. **Rekaman layar**:
   - Kalau ukurannya **di bawah 100 MB**, simpan file videonya di folder `video/`.
   - Kalau **100 MB atau lebih** (GitHub menolak file sebesar itu), unggah ke Google Drive. Atur aksesnya menjadi **"Siapa saja yang memiliki link dapat melihat"**, lalu tempel tautannya di `video/link.md`.
2. **Kode dan rekaman**: commit lalu push ke repo private-mu:

   ```bash
   git add .
   git commit -m "Hasil tes teknis"
   git push
   ```

   Buka repo-mu di GitHub dan pastikan kode terbaru serta file video atau `video/link.md` sudah masuk. Kalau memakai Google Drive, buka tautannya di jendela penyamaran (incognito) untuk memastikan videonya bisa diputar tanpa login.
3. **Kabari tim rekrutmen lewat WhatsApp dan Teams**, sesuai tenggat yang diberikan, bahwa hasilmu sudah siap direview. Sertakan:
   - tautan repo private-mu, misalnya `https://github.com/USERNAME-KAMU/NAMA-REPO`
   - tautan undangan collaborator: `https://github.com/USERNAME-KAMU/NAMA-REPO/invitations`
   - **daftar menit** di rekaman saat kamu mulai mengerjakan tiap laporan, cukup beberapa baris. Contoh:

     ```
     Laporan 2: menit 04.10
     Laporan 1: menit 21.30
     Laporan 3: menit 43.00
     ```

Pastikan undangan collaborator untuk `ahmadaqib` sudah terkirim. Tanpa itu, kami tidak bisa membuka repo-mu.

## Yang kami nilai

Kami menilai cara kerjamu, bukan jumlah laporan yang selesai: bagaimana kamu mencari penyebab masalah, bagaimana kamu memakai AI, dan bagaimana kamu memastikan hasilnya benar.

Setelah menonton rekaman, kami akan mengajakmu sesi singkat 15–20 menit lewat Teams. Di sesi itu kamu akan berbagi layar, menjelaskan hasil kerjamu, lalu mengerjakan satu perubahan kecil pada kodemu secara langsung. Jadi pastikan kamu memahami setiap perubahan yang kamu kirim, termasuk yang dibuat dengan bantuan AI.

Selamat mengerjakan.
