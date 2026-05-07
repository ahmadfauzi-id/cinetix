# Setup & Running Instructions

## Persyaratan Sistem

- Web Browser modern (Chrome, Firefox, Safari, atau Edge)
- Text Editor (VS Code, Sublime, Notepad++, dll) - opsional untuk editing

## Langkah-Langkah Menjalankan

### Option 1: Direct File Opening (Paling Mudah)

1. **Buka Windows Explorer / File Manager**
2. **Navigasi ke folder**: `C:\Users\HP\Documents\Project PBO`
3. **Double-click file** `index.html`
4. File akan terbuka di browser default Anda

### Option 2: Drag & Drop ke Browser

1. **Buka Web Browser** (Chrome, Firefox, dll)
2. **Buka Windows Explorer** ke folder `Project PBO`
3. **Drag and drop** file `index.html` ke window browser
4. File akan langsung dimuat

### Option 3: Menggunakan Web Server (Lebih Baik untuk Production)

#### Menggunakan Python (Jika terinstall):

**Windows PowerShell:**
```powershell
cd "C:\Users\HP\Documents\Project PBO"
python -m http.server 8000
```

Kemudian buka browser dan akses: `http://localhost:8000`

#### Menggunakan Node.js (Jika terinstall):

**Windows PowerShell:**
```powershell
cd "C:\Users\HP\Documents\Project PBO"
npx http-server
```

Kemudian buka browser dan akses: `http://localhost:8080`

#### Menggunakan VS Code Live Server:

1. Buka folder `Project PBO` di VS Code
2. Install extension "Live Server" oleh Ritwick Dey
3. Klik kanan pada `index.html`
4. Pilih "Open with Live Server"
5. Browser akan terbuka otomatis dengan file

## Testing Flow

### Test Flow Standar:

```
LOGIN PAGE
    ↓
    Input: username (apa saja), password (apa saja)
    Klik: LOGIN
    ↓
MOVIE SELECTION PAGE
    ↓
    Select: Movie, Theatre, Date, Time
    Input: No. of Tickets
    Klik: SUBMIT
    ↓
BOOKING CONFIRMATION PAGE
    ↓
    Review: Semua detail pemesanan
    Klik: PROCEED TO PAYMENT
    ↓
PAYMENT SELECTION PAGE
    ↓
    Select: Payment Type (default: Debit Card)
    Klik: MAKE PAYMENT
    ↓
CARD DETAILS PAGE
    ↓
    Input: Card Number, Holder Name, CVV, Exp
    Klik: PROCEED
    ↓
RECEIPT PAGE
    ↓
    Konfirmasi pemesanan selesai
    Klik: BACK TO HOME (kembali ke LOGIN)
```

### Test Skenario Alternatif:

1. **Registrasi Baru**
   - Di LOGIN PAGE → Klik NEW REGISTER
   - Isi form registrasi
   - Klik SIGN UP
   - Kembali ke LOGIN

2. **Pembatalan**
   - Di BOOKING CONFIRMATION → Klik BACK
   - Akan kembali ke MOVIE SELECTION

3. **Ubah Metode Pembayaran**
   - Di PAYMENT SELECTION → Pilih metode lain
   - Klik MAKE PAYMENT

## Browser Console Debugging

Jika ada error, buka Developer Tools:
- **Chrome/Edge**: Ctrl + Shift + J atau F12
- **Firefox**: Ctrl + Shift + K atau F12
- **Safari**: Cmd + Option + J

Di Console tab, Anda bisa lihat error messages jika ada.

## Troubleshooting

### Masalah: File HTML tidak terbuka

**Solusi:**
- Pastikan path folder benar: `C:\Users\HP\Documents\Project PBO`
- Coba gunakan browser lain
- Gunakan method drag & drop

### Masalah: CSS/JavaScript tidak dimuat (styling weird)

**Solusi:**
- Hard refresh browser: **Ctrl + F5** (Windows) atau **Cmd + Shift + R** (Mac)
- Clear browser cache
- Pastikan ketiga file ada di folder yang sama:
  - index.html
  - styles.css
  - script.js

### Masalah: Button tidak responsif

**Solusi:**
- Buka browser console (F12)
- Cek apakah ada error messages
- Pastikan JavaScript enabled di browser (biasanya default enabled)

### Masalah: Form validation tidak bekerja

**Solusi:**
- Browser versi lama mungkin tidak support beberapa fitur
- Update browser ke versi terbaru
- Coba browser lain untuk test

## Development & Editing

### Jika ingin edit file:

1. **Gunakan VS Code:**
   - File → Open Folder → Pilih `Project PBO`
   - Edit file sesuai kebutuhan
   - Save (Ctrl + S)
   - Refresh browser (F5)

2. **Menggunakan Text Editor biasa:**
   - Klik kanan file → Open with → Notepad/Editor
   - Edit sesuai kebutuhan
   - Save file
   - Refresh browser

## File Structure Check

Sebelum menjalankan, pastikan struktur folder seperti ini:

```
C:\Users\HP\Documents\Project PBO\
├── index.html          ✓ Harus ada
├── styles.css          ✓ Harus ada
├── script.js           ✓ Harus ada
├── README.md           ✓ Dokumentasi (opsional)
└── SETUP.md            ✓ File ini (opsional)
```

Jika ada file yang hilang, sistem tidak akan berfungsi dengan baik.

## Performance Tips

1. **Bersihkan cache browser** secara berkala
2. **Jangan buka terlalu banyak tab** saat testing
3. **Gunakan browser yang ringan** (Chrome lebih cepat dari Firefox biasanya)
4. **Close background applications** untuk performa maksimal

## Next Steps

Setelah UI ini berfungsi dengan baik, langkah selanjutnya:

1. **Backend Development**: Buat REST API dengan Java/Spring Boot
2. **Database**: Setup MySQL/PostgreSQL untuk menyimpan data
3. **Integration**: Connect frontend dengan backend API
4. **Testing**: Unit testing dan integration testing
5. **Deployment**: Deploy ke production server

## Support & Help

Jika ada pertanyaan atau kendala:

1. Cek file `README.md` untuk dokumentasi lengkap
2. Buka browser console (F12) untuk error messages
3. Pastikan semua file ada di folder yang benar
4. Coba di browser berbeda untuk isolate issues

---

**Good luck with your Movie Ticket Booking System! 🎬🎫**
