# KBM-GPP (Ganerate Poster Promosi)

Aplikasi untuk memasang nama dan nomor HP/WhatsApp reseller atau marketing ke poster/pamflet kosong, tanpa perlu bolak-balik ekspor desain.

## Fitur
- Unggah template poster kosong (PNG, JPG, WebP) atau coba dengan poster contoh bawaan.
- Seret posisi **Nama** dan **No. HP** langsung di atas poster.
- Atur jenis huruf, ukuran, ketebalan, warna, perataan, kotak latar, dan bayangan.
- Tambah kontak satu per satu atau **Import** banyak kontak sekaligus.
- Tersimpan lokal di browser/aplikasi (IndexedDB).
- Ekspor satuan (PNG/JPG), salin/bagikan langsung ke WhatsApp, atau **Ekspor ZIP** untuk semua kontak sekaligus.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

### Cek Kualitas & Build Web
```bash
npm run lint
npm run typecheck
npm run build
```

### Android (Capacitor)
```bash
npm run cap:sync
npx cap open android
```

### Windows Desktop (Tauri v2)
```bash
npx tauri dev
npx tauri build
```

## Rilis Otomatis (APK, Windows EXE & ZIP)
Setiap tag `v*` yang di-push ke GitHub (contoh: `git tag v1.0.0 && git push origin v1.0.0`) akan memicu workflow `.github/workflows/release.yml` untuk membangun:
- `KBM-GPP-Ganerate-Poster-Promosi-<versi>-android.apk`
- `KBM-GPP-Ganerate-Poster-Promosi-<versi>-windows-setup.exe`
- `KBM-GPP-Ganerate-Poster-Promosi-<versi>-windows-portable.exe`
- `KBM-GPP-Ganerate-Poster-Promosi-<versi>-all.zip` (berisi seluruh file rilis di atas)

Jika ingin memakai keystore rilis Android sendiri, tambahkan repository secrets berikut di GitHub:
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
