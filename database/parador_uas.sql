-- Database Parador Hotels & Resorts Management
-- Import ke phpMyAdmin / MySQL / MariaDB

CREATE DATABASE IF NOT EXISTS `parador_uas` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `parador_uas`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `contact_messages`;
DROP TABLE IF EXISTS `galleries`;
DROP TABLE IF EXISTS `articles`;
DROP TABLE IF EXISTS `service_packages`;
DROP TABLE IF EXISTS `hotel_units`;
DROP TABLE IF EXISTS `company_profiles`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(100) NOT NULL DEFAULT 'Super Admin',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Default Login: admin@parador-hotels.com / admin123 (bcrypt hash)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(1, 'Administrator Parador', 'admin@parador-hotels.com', '$2y$10$FKzbcXz2hp8l4qgff0z7huL7As9CqBgl6DYE1lCNTMGDe6BGFKKWm', 'Super Admin');

CREATE TABLE `company_profiles` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_name` VARCHAR(255) NOT NULL,
  `brand_mark` VARCHAR(100) NOT NULL,
  `hero_tagline` VARCHAR(150) NOT NULL,
  `hero_title` VARCHAR(255) NOT NULL,
  `hero_description` TEXT NOT NULL,
  `hero_image` VARCHAR(255) NOT NULL,
  `about_title` VARCHAR(255) NOT NULL,
  `about_description` TEXT NOT NULL,
  `about_experience_years` VARCHAR(60) NOT NULL,
  `about_image` VARCHAR(255) NOT NULL,
  `vision` TEXT NOT NULL,
  `mission` TEXT NOT NULL,
  `address` TEXT NOT NULL,
  `phone` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `operating_hours` VARCHAR(150) NOT NULL,
  `stat_hotels` VARCHAR(20) NOT NULL,
  `stat_meeting_rooms` VARCHAR(20) NOT NULL,
  `stat_max_pax` VARCHAR(20) NOT NULL,
  `stat_guests` VARCHAR(20) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `company_profiles` VALUES (
  1,
  'Parador Hotels & Resorts Management',
  'PARADOR HOTELS',
  'PARADOR HOTELS & RESORTS',
  'Redefining Luxury & Hospitality',
  'Menghadirkan kenyamanan menginap berkelas dunia, ruang pertemuan bisnis modern, serta ruang perjamuan elegan di destinasi paling strategis di Indonesia.',
  '/images/parador-hero.jpg',
  'Dedikasi Terhadap Kenyamanan & Kemewahan',
  'Parador Hotels & Resorts Management adalah perusahaan manajemen perhotelan terpercaya yang mengelola berbagai merek properti ternama seperti Atria Hotels, Vega Hotel, Fame Hotels, dan Starlet Hotels. Kami berkomitmen memberikan pengalaman menginap terbaik serta fasilitas MICE unggulan di destinasi strategis di Indonesia.',
  '10+ Tahun',
  '/images/about-parador.jpg',
  'Menjadi perusahaan manajemen perhotelan paling terkemuka dan terpercaya di Indonesia yang dikenal atas keunggulan inovasi, pelayanan yang hangat, serta kontribusi positif terhadap industri pariwisata nasional.',
  'Mewujudkan standar pelayanan terbaik yang konsisten bagi seluruh tamu.\nMenyediakan ruang pertemuan bisnis dan acara sosial yang modern serta relevan.\nMemberikan nilai tambah berkelanjutan bagi para pemilik properti dan mitra bisnis.',
  'Soho Edition Gading Serpong, Jl. Boulevard Raya Gading Serpong, Tangerang, Banten 15810',
  '(021) 5421 7000 / +62 811 1901 7000',
  'info@parador-hotels.com',
  'Senin - Jumat: 08.00 - 18.00 WIB',
  '9+', '30+', '1000+', '100k+',
  NOW(), NOW()
);

CREATE TABLE `hotel_units` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `brand` VARCHAR(100) NOT NULL,
  `city` VARCHAR(120) NOT NULL,
  `short_description` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `hotel_units` (`id`, `name`, `slug`, `brand`, `city`, `short_description`, `description`, `address`, `phone`, `image`) VALUES
(1, 'Atria Hotel Magelang', 'atria-hotel-magelang', 'Atria Hotels', 'Magelang, Jawa Tengah', 'Gedung utama dan fasilitas akomodasi Atria Hotel Magelang.', 'Hotel bintang 4 strategis dekat kawasan wisata Candi Borobudur dengan ballroom megah.', 'Jl. Jend. Sudirman No. 42, Magelang', '(0293) 321 9999', '/images/hotel-atria-magelang.jpg'),
(2, 'Atria Hotel Gading Serpong', 'atria-hotel-gading-serpong', 'Atria Hotels', 'Tangerang, Banten', 'Gedung utama dan fasilitas MICE Atria Hotel Gading Serpong.', 'Flagship hotel bintang 4 di jantung Gading Serpong dengan Grand Ballroom berkapasitas 1.000 tamu.', 'Jl. Gading Serpong Boulevard Kav. 2, Tangerang', '(021) 2921 5999', '/images/hotel-atria-gading-serpong.jpg'),
(3, 'Atria Hotel Residences Gading Serpong', 'atria-hotel-residences-gading-serpong', 'Atria Residences', 'Tangerang, Banten', 'Gedung Atria Hotel Residences Gading Serpong.', 'Apartemen servis modern untuk hunian jangka panjang maupun pertemuan eksklusif.', 'Jl. Boulevard Gading Serpong Kav. 1, Tangerang', '(021) 3972 8999', '/images/hotel-atria-residences.jpg'),
(4, 'Atria Hotel Malang', 'atria-hotel-malang', 'Atria Hotels', 'Malang, Jawa Timur', 'Gedung utama Atria Hotel Malang.', 'Menggabungkan keramahan Jawa Timur dengan fasilitas konferensi berstandar internasional.', 'Jl. Letjen S. Parman No. 87-89, Malang', '(0341) 409 999', '/images/hotel-atria-malang.jpg'),
(5, 'Vega Hotel Gading Serpong', 'vega-hotel-gading-serpong', 'Vega Hotel', 'Tangerang, Banten', 'Gedung utama Vega Hotel Gading Serpong.', 'Hotel bisnis dinamis dengan ruang pertemuan fleksibel dan aktivitas keluarga.', 'CBD Gading Serpong Lot #2, Tangerang', '(021) 2920 5999', '/images/hotel-vega-gading-serpong.jpg'),
(6, 'Fame Hotel Gading Serpong', 'fame-hotel-gading-serpong', 'Fame Hotels', 'Tangerang, Banten', 'Gedung Fame Hotel Gading Serpong.', 'Hotel tematik penuh gaya untuk workshop kreatif dan perayaan sosial.', 'Jl. Boulevard Gading Serpong Kav. 30, Tangerang', '(021) 5999 0888', '/images/hotel-fame-gading-serpong.jpg'),
(7, 'Fame Hotel Sunset Road Bali', 'fame-hotel-sunset-road-bali', 'Fame Hotels', 'Kuta, Bali', 'Gedung Fame Hotel Sunset Road Bali.', 'Menghadirkan paket tropical gathering dan meeting insentif di Sunset Road Bali.', 'Jl. Sunset Road No. 9, Kuta, Bali', '(0361) 472 7999', '/images/hotel-fame-sunset-bali.jpg'),
(8, 'Starlet Hotel Serpong', 'starlet-hotel-serpong', 'Starlet Hotels', 'Tangerang, Banten', 'Gedung Starlet Hotel Serpong.', 'Hotel ekonomis modern dengan ruang smart meeting ringkas.', 'Jl. Raya Serpong KM. 7 No. 35, Tangerang Selatan', '(021) 5315 8999', '/images/hotel-starlet-serpong.jpg'),
(9, 'Starlet Hotel BSD', 'starlet-hotel-bsd', 'Starlet Hotels', 'BSD City, Tangerang', 'Gedung Starlet Hotel BSD.', 'Berlokasi dekat ICE BSD City dengan fasilitas briefing room profesional.', 'Jl. BSD Boulevard Utara SC II.5, BSD City', '(021) 5089 8999', '/images/hotel-starlet-bsd.jpg');

CREATE TABLE `service_packages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `hotel_unit_id` BIGINT UNSIGNED NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `category` VARCHAR(80) NOT NULL,
  `capacity_pax` INT NOT NULL,
  `price_start` BIGINT NOT NULL,
  `summary` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `facilities` TEXT NULL,
  `image` VARCHAR(255) NOT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_service_hotel` FOREIGN KEY (`hotel_unit_id`) REFERENCES `hotel_units` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `service_packages` (`id`, `hotel_unit_id`, `title`, `slug`, `category`, `capacity_pax`, `price_start`, `summary`, `description`, `facilities`, `image`, `is_featured`) VALUES
(1, 2, 'Half Day Meeting Package', 'half-day-meeting-package-atria-gs', 'Paket Rapat', 120, 425000, 'Fasilitas rapat profesional setengah hari lengkap dengan coffee break dan proyektor kelas bisnis.', 'Dirancang untuk rapat manajemen, presentasi klien, atau rapat koordinasi setengah hari (4 jam).', 'Ruang rapat 4 jam\n1x Coffee Break & Lunch\nProyektor HD & Sound System', '/images/pkg-meeting-room.jpg', 1),
(2, 2, 'Grand Ballroom Venue', 'grand-ballroom-venue-atria-gs', 'Venue', 1000, 45000000, 'Ruang pertemuan dan perjamuan mewah untuk menjamu acara perusahaan skala besar.', 'Grand Ballroom pillarless berkapasitas hingga 1.000 tamu dengan tata suara profesional.', 'Kapasitas hingga 1.000 tamu\nRuang VIP & Foyer\nSistem Audio Visual Lengkap', '/images/pkg-grand-ballroom.jpg', 1),
(3, 1, 'Executive Boardroom Meeting', 'executive-boardroom-magelang', 'Paket Rapat', 24, 550000, 'Ruang rapat direksi privat dengan meja mahoni panjang dan layanan butler.', 'Fasilitas boardroom eksklusif untuk rapat direksi dan negosiasi strategis.', 'Meja Boardroom 24 Kursi\n2x Coffee Break & Lunch\nSmart TV 75 Inch', '/images/pkg-executive-meeting.jpg', 0),
(4, 4, 'Corporate Gathering & Gala Night', 'corporate-gathering-malang', 'Gathering', 450, 385000, 'Paket gathering perusahaan lengkap dengan panggung hiburan dan hidangan khas.', 'Rayakan pencapaian tahunan perusahaan dengan konsep gala dinner interaktif.', 'Ballroom 6 jam\nBuffet Gala Dinner\nPanggung Hiburan', '/images/pkg-corporate-gathering.jpg', 1),
(5, 7, 'Tropical Gathering & Incentive Bali', 'tropical-gathering-bali', 'Gathering', 200, 475000, 'Program seminar dan company outing bernuansa tropis di Sunset Road Bali.', 'Kombinasi ruang rapat modern dengan aktivitas kebersamaan khas Bali.', 'Ruang Seminar Full Day\n2x Coffee Break & Dinner\nKoordinator Acara', '/images/pkg-tropical-gathering.jpg', 0),
(6, 5, 'Full Day Workshop & Seminar', 'full-day-workshop-vega', 'Paket Rapat', 180, 460000, 'Paket pelatihan korporasi seharian penuh dengan tata ruang interaktif.', 'Ideal untuk pelatihan karyawan, seminar publik, dan lokakarya teknologi.', 'Akses Ruang 8 Jam\n2x Coffee Break & Lunch\nTechnical Support', '/images/pkg-workshop.jpg', 0),
(7, 3, 'Executive Networking Lounge', 'executive-networking-lounge', 'Gathering', 80, 350000, 'Ruang lounge kontemporer untuk temu komunitas bisnis dan product showcase.', 'Atmosfer santai profesional dilengkapi penyajian canape dan kopi spesialti.', 'Canape & Beverage 3 Jam\nStanding Cocktail Setup\nLayar Presentasi', '/images/pkg-networking.jpg', 0),
(8, 6, 'Signature Celebration & Cocktail Party', 'signature-celebration-fame-gs', 'Perayaan', 150, 325000, 'Paket pesta perayaan modern untuk peluncuran brand dan malam keakraban.', 'Suasana perayaan penuh energi dengan tata cahaya dinamis dan buffet dinner.', 'Venue Privat 4 Jam\nBuffet Dinner & Mocktail\nDJ/MC Ready', '/images/pkg-party.jpg', 0),
(9, 6, 'Joyful Birthday Package', 'joyful-birthday-package-fame', 'Perayaan', 60, 275000, 'Paket ulang tahun hangat lengkap dengan kue ulang tahun dan dekorasi.', 'Cocok untuk perayaan ulang tahun keluarga dan syukuran sahabat.', 'Ruang Privat 4 Jam\nMenu Prasmanan\nComplimentary Birthday Cake', '/images/pkg-birthday.jpeg', 0),
(10, 5, 'Little Chef Kids Cooking Class', 'kids-cooking-class-vega', 'Kids Activity', 40, 185000, 'Aktivitas edukatif memasak untuk anak bersama chef hotel.', 'Setiap peserta mendapat topi koki, celemek, bahan kue, dan sertifikat.', 'Topi Koki & Apron\nBimbingan Chef Hotel\nSertifikat Partisipasi', '/images/pkg-kids-cooking.jpg', 0),
(11, 8, 'Smart Meeting Capsule', 'smart-meeting-starlet-serpong', 'Paket Rapat', 20, 215000, 'Ruang rapat efisien berdinding kaca dengan Smart TV kolaboratif.', 'Solusi pertemuan bisnis hemat anggaran dengan konektivitas nirkabel.', 'Kapasitas 20 Orang\nSmart TV Wireless\n1x Coffee Break', '/images/pkg-smart-meeting.jpg', 0);

CREATE TABLE `articles` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `category` VARCHAR(80) NOT NULL,
  `author` VARCHAR(100) NOT NULL,
  `summary` TEXT NOT NULL,
  `content` LONGTEXT NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `published_at` DATE NOT NULL,
  `status` ENUM('published', 'draft') NOT NULL DEFAULT 'published',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `articles` (`id`, `title`, `slug`, `category`, `author`, `summary`, `content`, `image`, `published_at`, `status`) VALUES
(1, 'Standar Baru Layanan MICE Terpadu di Kawasan Gading Serpong', 'standar-baru-layanan-mice-gading-serpong', 'Berita Perusahaan', 'Tim Komunikasi Parador', 'Parador Hotels & Resorts memperkuat fasilitas konferensi berkapasitas besar dengan teknologi audio-visual terkini di Atria Hotel Gading Serpong.', 'Parador Hotels & Resorts Management terus berinovasi dalam menghadirkan fasilitas MICE yang adaptif terhadap kebutuhan korporasi modern dengan layanan satu pintu.', '/images/parador-aerial.jpeg', '2026-11-18', 'published'),
(2, 'Tips Memilih Tata Ruang Rapat yang Efektif untuk Workshop Korporasi', 'tips-memilih-tata-ruang-rapat-workshop', 'Panduan Acara', 'Raka Pratama', 'Pemilihan formasi meja mulai dari U-Shape, Classroom, hingga Boardroom sangat menentukan tingkat interaksi peserta.', 'Keberhasilan sebuah rapat sangat dipengaruhi tata letak ruangan. Format Boardroom cocok untuk diskusi direksi sedangkan Classroom ideal untuk pelatihan teknis.', '/images/pkg-workshop.jpg', '2026-11-28', 'published'),
(3, 'Tren Corporate Gathering Hybrid dan Aktivitas Keluarga Akhir Pekan', 'tren-corporate-gathering-dan-aktivitas-keluarga', 'Hospitality', 'Nadia Kusuma', 'Perusahaan kini memadukan sesi rapat tahunan dengan kegiatan ramah keluarga seperti Kids Cooking Class dan gala dinner santai.', 'Melalui jaringan hotel Parador di Tangerang, Malang, Magelang, dan Bali, penyelenggara dapat menggabungkan townhall pagi dengan aktivitas keluarga.', '/images/pkg-corporate-gathering.jpg', '2026-12-03', 'published'),
(4, 'Ekspansi Kenyamanan Menginap Bisnis di Koridor BSD dan Sunset Road Bali', 'ekspansi-kenyamanan-menginap-bsd-bali', 'Properti', 'Tim Komunikasi Parador', 'Sinergi Starlet Hotel BSD dan Fame Hotel Sunset Road menjawab kebutuhan mobilitas tinggi pelancong bisnis.', 'Tamu perusahaan dapat menikmati proses reservasi grup yang seragam serta kualitas kamar konsisten lintas kota.', '/images/hotel-fame-sunset-bali.jpg', '2026-12-08', 'published');

CREATE TABLE `galleries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(80) NOT NULL,
  `hotel_unit_id` BIGINT UNSIGNED NULL,
  `caption` VARCHAR(255) NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_gallery_hotel` FOREIGN KEY (`hotel_unit_id`) REFERENCES `hotel_units` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `galleries` (`id`, `title`, `category`, `hotel_unit_id`, `caption`, `image`) VALUES
(1, 'Kawasan Terpadu Parador Gading Serpong', 'Arsitektur & Properti', 2, 'Pemandangan udara kompleks Atria Hotel, Atria Residences, dan Vega Hotel.', '/images/parador-aerial.jpeg'),
(2, 'Grand Ballroom Pillarless', 'Ballroom & Venue', 2, 'Interior Grand Ballroom megah dengan pencahayaan kristal modern.', '/images/ballroom-cover.jpg'),
(3, 'Global Business Forum Setup', 'Konferensi', 2, 'Penataan panggung konferensi berskala nasional.', '/images/pkg-grand-ballroom.jpg'),
(4, 'Executive Boardroom Atria', 'Ruang Rapat', 1, 'Ruang rapat pimpinan berdesain elegan kapasitas 24 peserta.', '/images/pkg-executive-meeting.jpg'),
(5, 'Corporate Family Gathering', 'Acara & Gathering', 4, 'Momen kebersamaan acara perusahaan dengan panggung hiburan.', '/images/pkg-corporate-gathering.jpg'),
(6, 'Smart Meeting Glass Room', 'Ruang Rapat', 8, 'Ruang pertemuan ringkas bercahaya alami untuk kolaborasi tim.', '/images/pkg-smart-meeting.jpg'),
(7, 'Teras Lounge Malam Parador', 'Fasilitas', 3, 'Area bersantai terbuka dengan pemandangan kota di malam hari.', '/images/about-parador.jpg'),
(8, 'Little Chef Cooking Session', 'Aktivitas Keluarga', 5, 'Keceriaan peserta anak dalam kelas memasak bersama chef hotel.', '/images/pkg-kids-cooking.jpg');

CREATE TABLE `contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `subject` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('unread', 'read', 'replied') NOT NULL DEFAULT 'unread',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `contact_messages` (`id`, `full_name`, `email`, `phone`, `subject`, `message`, `status`) VALUES
(1, 'Andi Wijaya', 'andi.wijaya@nusantaratech.co.id', '081298765432', 'Atria Hotel Gading Serpong', 'Mohon informasi ketersediaan Grand Ballroom dan paket fullboard untuk 350 peserta pada Februari 2027.', 'unread'),
(2, 'Siti Rahmawati', 'siti.rahma@kreasievent.id', '081345678901', 'Fame Hotel Sunset Road Bali', 'Ingin menanyakan penawaran Tropical Gathering untuk 120 tamu selama 3 hari 2 malam.', 'read');

SET FOREIGN_KEY_CHECKS = 1;
