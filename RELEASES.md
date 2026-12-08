# Prosedur Rilis dan Pembaruan APK Mider

Website `mider.my.id/download/` membaca informasi rilis langsung dari GitHub Releases:

- Repository distribusi: `seruitapps-svg/mider-downloads`
- Endpoint metadata publik: `https://api.github.com/repos/seruitapps-svg/mider-downloads/releases/latest`
- Asset APK yang diprioritaskan: `mider.apk`

## Setiap kali menerbitkan versi baru

1. Build APK dari repository aplikasi dan pastikan build berhasil.
2. Naikkan `versionCode` (harus selalu lebih besar dari versi sebelumnya) dan ubah `versionName` sesuai nomor versi yang ditampilkan.
3. Buat GitHub Release baru di repository `mider-downloads`, dengan tag versi yang jelas, misalnya `v1.0.27`.
4. Lampirkan APK hasil build sebagai asset bernama persis `mider.apk`.
5. Isi release notes dengan daftar perubahan yang benar-benar masuk ke versi tersebut.
6. Terbitkan release sebagai rilis stabil (bukan draft/prerelease) setelah APK diverifikasi.
7. Buka `https://mider.my.id/download/` dan pastikan versi, tanggal, ukuran, catatan rilis, dan tombol unduh mengarah ke asset rilis terbaru.

## Aturan penting

- Jangan mengunggah APK yang belum lolos build/verifikasi.
- Jangan mengganti file APK stabil lama sebelum rilis baru siap.
- Jangan memakai tag versi yang sama untuk dua APK berbeda.
- Jangan menurunkan `versionCode`; Android dapat menolak pemasangan versi yang lebih rendah.
- Untuk pemasangan sebagai pembaruan, package/application ID dan sertifikat penandatangan APK harus sama dengan aplikasi terpasang.
- Pengguna tetap menyetujui pemasangan melalui Android. Website hanya menyediakan informasi dan file APK, bukan memasang aplikasi secara diam-diam.
- Halaman download menampilkan fallback ke file lama di branch utama jika GitHub Releases belum tersedia atau API gagal. Dalam kondisi fallback, halaman secara eksplisit menyatakan bahwa nomor versi dan metadata rilis belum dapat dipastikan.

## Pemeriksaan sebelum mengumumkan rilis

- [ ] Release berstatus published dan bukan prerelease.
- [ ] Asset `mider.apk` tersedia dan dapat diunduh.
- [ ] Versi pada APK sesuai tag release.
- [ ] `versionCode` lebih tinggi daripada build yang sudah beredar.
- [ ] APK memakai application ID dan signing certificate yang sama.
- [ ] Halaman download menampilkan metadata release terbaru.
- [ ] Instalasi pembaruan diuji pada perangkat yang memiliki versi sebelumnya.
