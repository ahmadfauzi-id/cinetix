# Online Movie Ticket Booking System - UI

Implementasi UI untuk Sistem Pemesanan Tiket Bioskop Online berdasarkan spesifikasi dalam PDF.

## 📁 Struktur File

```
Project PBO/
├── index.html       # File HTML utama dengan semua halaman
├── styles.css       # Styling dan desain UI
├── script.js        # Interaktivitas JavaScript
└── README.md        # Dokumentasi (file ini)
```

## 🎬 Modul-Modul

Sistem ini terdiri dari beberapa modul:

### 1. **Login Module** (Modul Login)
- Username dan Password
- Tombol LOGIN dan NEW REGISTER
- Validasi input dasar

### 2. **Registration Module** (Modul Registrasi)
- Form pendaftaran pengguna baru
- Input: Nama, Email, Nomor Telepon, Password
- Tombol SIGN UP untuk mendaftar

### 3. **Movie Selection Module** (Modul Pemilihan Film)
- Pilih Film
- Pilih Theater/Bioskop
- Pilih Tanggal Tayang
- Pilih Waktu Tayang
- Input Jumlah Tiket
- Tombol SUBMIT untuk melanjutkan

### 4. **Booking Confirmation** (Konfirmasi Pemesanan)
- Menampilkan ringkasan pemesanan
- Detail: jumlah tiket, teater, film, tanggal, waktu, harga
- Tombol untuk melanjutkan ke pembayaran atau kembali

### 5. **Payment Selection** (Pemilihan Metode Pembayaran)
- Pilihan pembayaran:
  - Kartu Kredit
  - Kartu Debit
  - Net Banking
  - Paytm Wallet
- Tombol MAKE PAYMENT

### 6. **Card Details** (Detail Kartu)
- Nomor Kartu
- Nama Pemegang Kartu
- CVV
- Bulan dan Tahun Kadaluarsa
- Tombol PROCEED untuk proses pembayaran

### 7. **Receipt/Confirmation** (Tanda Terima)
- Menampilkan ringkasan pemesanan final
- Pesan "THANKS FOR BOOKING"
- Tombol kembali ke halaman utama

### 8. **Cancel Confirmation** (Pembatalan)
- Menampilkan pesan pembatalan
- "YOUR BOOKING IS CANCELLED"
- "PLEASE VISIT AGAIN"

## 🚀 Cara Menggunakan

### 1. Buka Browser
Buka file `index.html` di web browser kesayangan Anda.

### 2. Login
- Masukkan username (bisa apa saja untuk testing)
- Masukkan password
- Klik tombol LOGIN

### 3. Pilih Film & Detail
- Pilih film dari dropdown
- Pilih teater
- Pilih tanggal tayang
- Pilih waktu tayang
- Input jumlah tiket yang diinginkan
- Klik SUBMIT

### 4. Konfirmasi Pemesanan
- Review detail pemesanan
- Klik PROCEED TO PAYMENT untuk lanjut atau BACK untuk kembali

### 5. Pilih Metode Pembayaran
- Pilih jenis pembayaran (Debit Card sudah terpilih default)
- Klik MAKE PAYMENT

### 6. Masukkan Detail Kartu
- Nomor Kartu (minimal 8 digit)
- Nama Pemegang Kartu
- CVV (3 digit)
- Bulan dan Tahun Kadaluarsa
- Klik PROCEED

### 7. Tanda Terima
- Lihat ringkasan pemesanan final
- Pesan "THANKS FOR BOOKING"

## 🎨 Fitur Desain

- **Responsive Design**: Bekerja baik di desktop dan mobile
- **Modern UI**: Gradient background dan smooth transitions
- **Form Validation**: Validasi input dasar untuk keamanan
- **Color Scheme**: 
  - Primary: Ungu (#667eea)
  - Secondary: Abu-abu (#999)
  - Accent: Biru (#0088cc)

## ⌨️ Keyboard Shortcuts

- **ESC**: Kembali ke halaman login dari mana saja

## 🔧 Fitur JavaScript

- Form validation
- Data persistence dalam session
- Navigation antar halaman
- Input formatting (nomor kartu, CVV)
- Automatic date range validation
- Responsive button styling

## 📱 Browser Support

- Chrome (v90+)
- Firefox (v88+)
- Safari (v14+)
- Edge (v90+)
- Mobile browsers

## 💾 Demo Data

Untuk testing cepat, gunakan data default:
- Username: testuser
- Password: password
- Film: MERSAL
- Theater: Shrishnu
- Tanggal: 2024-12-15
- Waktu: 7:00 AM
- Tiket: 2

## 📝 Catatan Pengembangan

### Untuk Backend Integration:
1. Ganti form submission dengan AJAX calls
2. Tambahkan authentication API endpoints
3. Integrasikan dengan database untuk film, teater, jadwal
4. Proses pembayaran sesungguhnya dengan payment gateway
5. Email confirmation untuk booking

### Untuk Fitur Tambahan:
- Search dan filter film
- Rating dan review film
- Seat selection dengan visual layout
- Multiple language support
- Dark mode
- Payment history
- Ticket cancellation system
- Refund processing

## 📄 Lisensi

Proyek ini adalah implementasi dari "Online Movie Ticket Booking System" untuk pembelajaran dan pengembangan.

---

**Dibuat untuk:** Project PBO (Pemrograman Berbasis Objek)
**Tanggal:** 2024
