# Parador Hotels & Resorts Management

Website Company Profile dan Panel Admin berbasis Laravel dan Bootstrap 5.

## Cara Menjalankan Project
1. Salin folder `app/`, `bootstrap/`, `database/`, `public/images/`, `resources/`, dan `routes/` ke folder project Laravel Anda.
2. Install dependensi PHP & PDF:
   ```bash
   composer install
   composer require barryvdh/laravel-dompdf
   ```
3. Sesuaikan koneksi database di `.env`, lalu jalankan:
   ```bash
   php artisan key:generate
   ```
4. Import `database/parador_uas.sql` ke MySQL / phpMyAdmin, atau jalankan:
   ```bash
   php artisan migrate --seed
   ```
5. Jalankan server Laravel:
   ```bash
   php artisan serve
   ```
   Buka `http://127.0.0.1:8000` untuk halaman publik dan `http://127.0.0.1:8000/login` untuk panel admin.
