import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import type {
  Article,
  CompanyProfile,
  ContactMessage,
  DashboardSummary,
  GalleryItem,
  HotelUnit,
  ServicePackage,
} from '../src/types';

export interface AdminRecord {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
}

export interface DatabaseSchema {
  profile: CompanyProfile;
  admins: AdminRecord[];
  hotels: HotelUnit[];
  services: ServicePackage[];
  articles: Article[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
}

const DB_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'parador-db.json');

function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();
  const passwordHash = bcrypt.hashSync('admin123', 10);

  return {
    admins: [
      {
        id: 1,
        name: 'Administrator Parador',
        email: 'admin@parador-hotels.com',
        passwordHash,
        role: 'Super Admin',
      },
    ],
    profile: {
      companyName: 'Parador Hotels & Resorts Management',
      brandMark: 'PARADOR HOTELS',
      heroTagline: 'PARADOR HOTELS & RESORTS',
      heroTitle: 'Redefining Luxury & Hospitality',
      heroDescription:
        'Menghadirkan kenyamanan menginap berkelas dunia, ruang pertemuan bisnis modern, serta ruang perjamuan elegan di destinasi paling strategis di Indonesia.',
      heroImage: '/images/parador-hero.jpg',
      aboutTitle: 'Dedikasi Terhadap Kenyamanan & Kemewahan',
      aboutDescription:
        'Parador Hotels & Resorts Management adalah perusahaan manajemen perhotelan terpercaya yang mengelola berbagai merek properti ternama seperti Atria Hotels, Vega Hotel, Fame Hotels, dan Starlet Hotels. Kami berkomitmen memberikan pengalaman menginap terbaik serta fasilitas MICE (Meetings, Incentives, Conferences, and Exhibitions) unggulan yang disesuaikan dengan kebutuhan pebisnis maupun wisatawan modern di berbagai destinasi strategis di Indonesia.',
      aboutExperienceYears: '10+ Tahun',
      aboutImage: '/images/about-parador.jpg',
      vision:
        'Menjadi perusahaan manajemen perhotelan paling terkemuka dan terpercaya di Indonesia yang dikenal atas keunggulan inovasi, pelayanan yang hangat, serta kontribusi positif terhadap industri pariwisata nasional.',
      mission:
        'Mewujudkan standar pelayanan terbaik yang konsisten bagi seluruh tamu.\nMenyediakan ruang pertemuan bisnis dan acara sosial yang modern serta relevan.\nMemberikan nilai tambah berkelanjutan bagi para pemilik properti dan mitra bisnis.',
      address:
        'Soho Edition Gading Serpong, Jl. Boulevard Raya Gading Serpong, Tangerang, Banten 15810',
      phone: '(021) 5421 7000 / +62 811 1901 7000',
      email: 'info@parador-hotels.com',
      operatingHours: 'Senin - Jumat: 08.00 - 18.00 WIB',
      statHotels: '9+',
      statMeetingRooms: '30+',
      statMaxPax: '1000+',
      statGuests: '100k+',
      updatedAt: now,
    },
    hotels: [
      {
        id: 1,
        name: 'Atria Hotel Magelang',
        slug: 'atria-hotel-magelang',
        brand: 'Atria Hotels',
        city: 'Magelang, Jawa Tengah',
        shortDescription: 'Gedung utama dan fasilitas akomodasi Atria Hotel Magelang.',
        description:
          'Berlokasi di pusat kota Magelang dengan akses cepat menuju kawasan wisata Candi Borobudur, Atria Hotel Magelang menawarkan kamar elegan, grand ballroom, dan ruang rapat eksekutif berkapasitas besar.',
        address: 'Jl. Jend. Sudirman No. 42, Magelang, Jawa Tengah 56125',
        phone: '(0293) 321 9999',
        image: '/images/hotel-atria-magelang.jpg',
        createdAt: now,
      },
      {
        id: 2,
        name: 'Atria Hotel Gading Serpong',
        slug: 'atria-hotel-gading-serpong',
        brand: 'Atria Hotels',
        city: 'Tangerang, Banten',
        shortDescription: 'Gedung utama dan fasilitas MICE Atria Hotel Gading Serpong.',
        description:
          'Flagship hotel bintang 4 di jantung kawasan bisnis Gading Serpong dengan Grand Ballroom berkapasitas hingga 1.000 tamu, 12 ruang pertemuan modern, serta layanan kuliner premium.',
        address: 'Jl. Gading Serpong Boulevard Kav. 2, Tangerang, Banten 15810',
        phone: '(021) 2921 5999',
        image: '/images/hotel-atria-gading-serpong.jpg',
        createdAt: now,
      },
      {
        id: 3,
        name: 'Atria Hotel Residences Gading Serpong',
        slug: 'atria-hotel-residences-gading-serpong',
        brand: 'Atria Residences',
        city: 'Tangerang, Banten',
        shortDescription: 'Gedung Atria Hotel Residences Gading Serpong.',
        description:
          'Apartemen servis bergaya modern dengan kenyamanan hunian jangka panjang maupun acara privat perusahaan di kawasan strategis Gading Serpong.',
        address: 'Jl. Boulevard Gading Serpong Kav. 1, Tangerang, Banten 15810',
        phone: '(021) 3972 8999',
        image: '/images/hotel-atria-residences.jpg',
        createdAt: now,
      },
      {
        id: 4,
        name: 'Atria Hotel Malang',
        slug: 'atria-hotel-malang',
        brand: 'Atria Hotels',
        city: 'Malang, Jawa Timur',
        shortDescription: 'Gedung utama Atria Hotel Malang.',
        description:
          'Menggabungkan nuansa hangat Jawa Timur dengan standar fasilitas MICE modern, cocok untuk konferensi nasional, gathering korporasi, dan perjamuan pernikahan.',
        address: 'Jl. Letjen S. Parman No. 87-89, Malang, Jawa Timur 65122',
        phone: '(0341) 409 999',
        image: '/images/hotel-atria-malang.jpg',
        createdAt: now,
      },
      {
        id: 5,
        name: 'Vega Hotel Gading Serpong',
        slug: 'vega-hotel-gading-serpong',
        brand: 'Vega Hotel',
        city: 'Tangerang, Banten',
        shortDescription: 'Gedung utama Vega Hotel Gading Serpong.',
        description:
          'Hotel bisnis dinamis berkonsep modern dengan fasilitas kolam renang semi-olympic, ruang rapat fleksibel, dan paket acara keluarga maupun komunitas.',
        address: 'CBD Gading Serpong Lot #2, Jl. CBD Barat, Tangerang 15810',
        phone: '(021) 2920 5999',
        image: '/images/hotel-vega-gading-serpong.jpg',
        createdAt: now,
      },
      {
        id: 6,
        name: 'Fame Hotel Gading Serpong',
        slug: 'fame-hotel-gading-serpong',
        brand: 'Fame Hotels',
        city: 'Tangerang, Banten',
        shortDescription: 'Gedung Fame Hotel Gading Serpong.',
        description:
          'Hotel tematik penuh gaya dengan ruang pertemuan kreatif untuk workshop, peluncuran produk, dan perayaan ulang tahun berkesan.',
        address: 'Jl. Boulevard Gading Serpong Kav. 30, Tangerang, Banten 15810',
        phone: '(021) 5999 0888',
        image: '/images/hotel-fame-gading-serpong.jpg',
        createdAt: now,
      },
      {
        id: 7,
        name: 'Fame Hotel Sunset Road Bali',
        slug: 'fame-hotel-sunset-road-bali',
        brand: 'Fame Hotels',
        city: 'Kuta, Bali',
        shortDescription: 'Gedung Fame Hotel Sunset Road Bali.',
        description:
          'Berlokasi di koridor utama Sunset Road Bali, menghadirkan paket tropical gathering, meeting insentif, dan acara sosial dengan sentuhan keramahan Pulau Dewata.',
        address: 'Jl. Sunset Road No. 9, Legian, Kuta, Badung, Bali 80361',
        phone: '(0361) 472 7999',
        image: '/images/hotel-fame-sunset-bali.jpg',
        createdAt: now,
      },
      {
        id: 8,
        name: 'Starlet Hotel Serpong',
        slug: 'starlet-hotel-serpong',
        brand: 'Starlet Hotels',
        city: 'Tangerang, Banten',
        shortDescription: 'Gedung Starlet Hotel Serpong.',
        description:
          'Hotel ekonomis modern dengan desain cerdas dan ruang smart meeting ringkas untuk kebutuhan bisnis cepat dan kolaborasi tim.',
        address: 'Jl. Raya Serpong KM. 7 No. 35, Tangerang Selatan 15326',
        phone: '(021) 5315 8999',
        image: '/images/hotel-starlet-serpong.jpg',
        createdAt: now,
      },
      {
        id: 9,
        name: 'Starlet Hotel BSD',
        slug: 'starlet-hotel-bsd',
        brand: 'Starlet Hotels',
        city: 'BSD City, Tangerang',
        shortDescription: 'Gedung Starlet Hotel BSD.',
        description:
          'Terletak dekat pusat pameran ICE BSD City, menyediakan akomodasi praktis serta ruang pertemuan modern bagi peserta pameran dan profesional.',
        address: 'Jl. BSD Boulevard Utara SC II.5, BSD City, Tangerang 15331',
        phone: '(021) 5089 8999',
        image: '/images/hotel-starlet-bsd.jpg',
        createdAt: now,
      },
    ],
    services: [
      {
        id: 1,
        hotelId: 2,
        title: 'Half Day Meeting Package',
        slug: 'half-day-meeting-package-atria-gs',
        category: 'Paket Rapat',
        capacityPax: 120,
        priceStart: 425000,
        summary:
          'Fasilitas rapat profesional setengah hari lengkap dengan coffee break dan proyektor kelas bisnis.',
        description:
          'Dirancang untuk rapat manajemen, presentasi klien, atau rapat koordinasi setengah hari (4 jam). Termasuk 1x coffee break premium, 1x makan siang prasmanan di Legen Restaurant, layar LED & proyektor HD, perlengkapan alat tulis, serta Wi-Fi berkecepatan tinggi.',
        facilities: [
          'Ruang rapat 4 jam (U-Shape / Classroom)',
          '1x Coffee Break & 1x Lunch Buffet',
          'Proyektor HD, Layar, & Sound System',
          'Meeting Kit & High-Speed Wi-Fi',
        ],
        image: '/images/pkg-meeting-room.jpg',
        isFeatured: true,
        createdAt: now,
      },
      {
        id: 2,
        hotelId: 2,
        title: 'Grand Ballroom Venue',
        slug: 'grand-ballroom-venue-atria-gs',
        category: 'Venue',
        capacityPax: 1000,
        priceStart: 45000000,
        summary:
          'Ruang pertemuan dan perjamuan mewah untuk menjamu acara perusahaan skala besar.',
        description:
          'Grand Ballroom Atria Hotel Gading Serpong memiliki langit-langit tinggi tanpa pilar (pillarless) dengan lampu gantung elegan, sistem tata suara profesional, ruang VIP transit, serta fleksibilitas partisi untuk konferensi nasional, gala dinner, maupun resepsi pernikahan.',
        facilities: [
          'Kapasitas hingga 1.000 tamu (Theater / Standing)',
          'Ruang VIP & Foyer Eksklusif',
          'Sistem Audio Visual & Pencahayaan Panggung',
          'Layanan Banquet & Dedicated Event Officer',
        ],
        image: '/images/pkg-grand-ballroom.jpg',
        isFeatured: true,
        createdAt: now,
      },
      {
        id: 3,
        hotelId: 1,
        title: 'Executive Boardroom Meeting',
        slug: 'executive-boardroom-magelang',
        category: 'Paket Rapat',
        capacityPax: 24,
        priceStart: 550000,
        summary:
          'Ruang rapat direksi privat dengan meja mahoni panjang, privasi penuh, dan layanan butler.',
        description:
          'Fasilitas boardroom eksklusif untuk rapat direksi, negosiasi strategis, dan pertemuan terbatas yang membutuhkan ketenangan maksimal serta dukungan perangkat konferensi video.',
        facilities: [
          'Meja Boardroom Kapasitas 24 Kursi Ergonomis',
          '2x Coffee Break & Business Lunch',
          'Smart TV 75 Inch & Video Conference Ready',
          'Private Hospitality Attendant',
        ],
        image: '/images/pkg-executive-meeting.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 4,
        hotelId: 4,
        title: 'Corporate Gathering & Gala Night',
        slug: 'corporate-gathering-malang',
        category: 'Gathering',
        capacityPax: 450,
        priceStart: 385000,
        summary:
          'Paket gathering perusahaan lengkap dengan panggung hiburan, dekorasi tematik, dan hidangan khas.',
        description:
          'Rayakan pencapaian tahunan perusahaan bersama tim dan mitra bisnis dengan konsep gala dinner interaktif, panggung live music, LED backdrop, dan menu nusantara maupun internasional pilihan chef.',
        facilities: [
          'Penggunaan Ballroom hingga 6 jam',
          'Buffet Gala Dinner & Welcome Drink',
          'Panggung Hiburan & Standard Sound System',
          'Meja Registrasi & Free Parking Voucher',
        ],
        image: '/images/pkg-corporate-gathering.jpg',
        isFeatured: true,
        createdAt: now,
      },
      {
        id: 5,
        hotelId: 7,
        title: 'Tropical Gathering & Incentive Bali',
        slug: 'tropical-gathering-bali',
        category: 'Gathering',
        capacityPax: 200,
        priceStart: 475000,
        summary:
          'Program seminar dan company outing bernuansa tropis di koridor strategis Sunset Road Bali.',
        description:
          'Kombinasi ruang rapat modern dengan aktivitas kebersamaan khas Bali, cocok untuk program insentif penjualan, townhall meeting regional, dan networking dinner.',
        facilities: [
          'Ruang Seminar Full Day + Dekorasi Tropis',
          '2x Coffee Break & Tropical Dinner',
          'LCD Projector & Wireless Microphone',
          'Koordinator Acara Khusus',
        ],
        image: '/images/pkg-tropical-gathering.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 6,
        hotelId: 5,
        title: 'Full Day Workshop & Seminar',
        slug: 'full-day-workshop-vega',
        category: 'Paket Rapat',
        capacityPax: 180,
        priceStart: 460000,
        summary:
          'Paket pelatihan korporasi seharian penuh dengan tata ruang interaktif dan dukungan audio visual.',
        description:
          'Ideal untuk pelatihan karyawan, seminar publik, dan lokakarya teknologi. Tersedia tata letak teater, kelas, maupun kelompok diskusi dengan koneksi internet stabil.',
        facilities: [
          'Akses Ruang 8 Jam (08.00 - 17.00 WIB)',
          '2x Coffee Break & 1x Makan Siang',
          'Flipchart, Spidol, dan Laser Pointer',
          'Dedicated Technical Support',
        ],
        image: '/images/pkg-workshop.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 7,
        hotelId: 3,
        title: 'Executive Networking Lounge',
        slug: 'executive-networking-lounge',
        category: 'Gathering',
        capacityPax: 80,
        priceStart: 350000,
        summary:
          'Ruang lounge kontemporer untuk acara temu komunitas bisnis, product showcase, dan cocktail reception.',
        description:
          'Atmosfer santai namun profesional untuk membangun relasi bisnis, dilengkapi bar penyajian canape, kopi spesialti, dan area duduk fleksibel.',
        facilities: [
          'Canape & Free-Flow Beverage 3 Jam',
          'Area Lounge & Standing Cocktail Setup',
          'Acoustic Background Audio',
          'Layar Presentasi Digital',
        ],
        image: '/images/pkg-networking.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 8,
        hotelId: 6,
        title: 'Signature Celebration & Cocktail Party',
        slug: 'signature-celebration-fame-gs',
        category: 'Perayaan',
        capacityPax: 150,
        priceStart: 325000,
        summary:
          'Paket pesta perayaan modern untuk peluncuran brand, anniversary, hingga malam keakraban.',
        description:
          'Hadirkan suasana perayaan penuh energi dengan tata cahaya dinamis, menu prasmanan dan stall pilihan, serta dukungan tim banquet yang sigap.',
        facilities: [
          'Venue Privat 4 Jam + Lighting Tematik',
          'Buffet Dinner & Mocktail Bar',
          'Sound System & DJ/MC Ready',
          'Photo Corner Backdrop Standar',
        ],
        image: '/images/pkg-party.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 9,
        hotelId: 6,
        title: 'Joyful Birthday Package',
        slug: 'joyful-birthday-package-fame',
        category: 'Perayaan',
        capacityPax: 60,
        priceStart: 275000,
        summary:
          'Paket ulang tahun hangat dan meriah lengkap dengan kue ulang tahun, dekorasi balon, dan MC.',
        description:
          'Cocok untuk perayaan ulang tahun keluarga, sweet seventeen, maupun syukuran sahabat dengan sajian kuliner lezat dan area foto khusus.',
        facilities: [
          'Ruang Privat 4 Jam + Dekorasi Balon',
          'Menu Prasmanan Pilihan (Min. 30 Pax)',
          'Complimentary Birthday Cake 20x20cm',
          'Standard Sound System & MC Standar',
        ],
        image: '/images/pkg-birthday.jpeg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 10,
        hotelId: 5,
        title: 'Little Chef Kids Cooking Class',
        slug: 'kids-cooking-class-vega',
        category: 'Kids Activity',
        capacityPax: 40,
        priceStart: 185000,
        summary:
          'Aktivitas edukatif memasak untuk anak bersama chef hotel, lengkap dengan topi koki dan sertifikat.',
        description:
          'Dirancang khusus untuk rombongan sekolah, komunitas keluarga, maupun perayaan akhir pekan anak. Setiap peserta mendapat celemek, topi koki, bahan kue segar, dan bimbingan langsung tim kuliner Vega Hotel.',
        facilities: [
          'Topi Koki & Apron Eksklusif untuk Anak',
          'Bahan Praktik & Bimbingan Chef Hotel',
          'Kids Meal Box & Sertifikat Partisipasi',
          'Area Pendampingan Orang Tua',
        ],
        image: '/images/pkg-kids-cooking.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 11,
        hotelId: 8,
        title: 'Smart Meeting Capsule',
        slug: 'smart-meeting-starlet-serpong',
        category: 'Paket Rapat',
        capacityPax: 20,
        priceStart: 215000,
        summary:
          'Ruang rapat efisien berdinding kaca dengan Smart TV kolaboratif untuk tim startup dan proyek cepat.',
        description:
          'Solusi pertemuan bisnis hemat anggaran tanpa mengorbankan kenyamanan, dilengkapi Smart TV presentasi nirkabel, kopi seduh segar, dan akses cepat dari jalan utama Serpong.',
        facilities: [
          'Ruang Kaca Modern Kapasitas 20 Orang',
          'Smart TV Wireless Screen Casting',
          '1x Coffee Break & Mineral Water',
          'High-Speed Dedicated Wi-Fi',
        ],
        image: '/images/pkg-smart-meeting.jpg',
        isFeatured: false,
        createdAt: now,
      },
      {
        id: 12,
        hotelId: 9,
        title: 'BSD Business Briefing Room',
        slug: 'bsd-business-briefing-starlet',
        category: 'Paket Rapat',
        capacityPax: 30,
        priceStart: 235000,
        summary:
          'Ruang briefing strategis dekat ICE BSD City untuk koordinasi tim pameran dan rapat harian.',
        description:
          'Menjawab kebutuhan tim eksibitor dan profesional di kawasan BSD City dengan paket sewa fleksibel per setengah hari atau harian penuh.',
        facilities: [
          'Kapasitas hingga 30 Pax (Classroom)',
          'Layar Presentasi & Audio Ringkas',
          'Coffee Break & Snack Box',
          'Akses Dekat Kawasan Bisnis BSD',
        ],
        image: '/images/pkg-smart-meeting.jpg',
        isFeatured: false,
        createdAt: now,
      },
    ],
    articles: [
      {
        id: 1,
        title: 'Standar Baru Layanan MICE Terpadu di Kawasan Gading Serpong',
        slug: 'standar-baru-layanan-mice-gading-serpong',
        category: 'Berita Perusahaan',
        author: 'Tim Komunikasi Parador',
        summary:
          'Parador Hotels & Resorts memperkuat fasilitas konferensi berkapasitas besar dengan teknologi audio-visual terkini di Atria Hotel Gading Serpong.',
        content:
          'Parador Hotels & Resorts Management terus berinovasi dalam menghadirkan fasilitas Meetings, Incentives, Conferences, and Exhibitions (MICE) yang adaptif terhadap kebutuhan korporasi modern. Di Atria Hotel Gading Serpong, pembaruan tata cahaya pintar, sistem suara berdefinisi tinggi, dan layanan katering tematik kini memungkinkan penyelenggaraan konferensi hingga 1.000 peserta dengan alur koordinasi satu pintu.\n\nSelain pembaruan infrastruktur ruang pertemuan, seluruh tim banquet telah mendapatkan pelatihan manajemen acara berbasis efisiensi waktu sehingga penyelenggara dapat fokus pada substansi acara.',
        image: '/images/parador-aerial.jpeg',
        publishedAt: '2026-11-18',
        status: 'published',
        createdAt: now,
      },
      {
        id: 2,
        title: 'Tips Memilih Tata Ruang Rapat yang Efektif untuk Workshop Korporasi',
        slug: 'tips-memilih-tata-ruang-rapat-workshop',
        category: 'Panduan Acara',
        author: 'Raka Pratama',
        summary:
          'Pemilihan formasi meja mulai dari U-Shape, Classroom, hingga Boardroom sangat menentukan tingkat interaksi peserta selama sesi pelatihan.',
        content:
          'Keberhasilan sebuah rapat atau lokakarya tidak hanya bergantung pada materi pembicara, tetapi juga pada tata letak ruangan. Untuk diskusi direksi dan pengambilan keputusan cepat, format Boardroom mendorong komunikasi tatap muka yang setara.\n\nSementara itu, format Classroom dan Cluster sangat disarankan untuk pelatihan teknis maupun workshop tim karena memudahkan peserta mencatat serta berkolaborasi dalam kelompok kecil tanpa kehilangan fokus ke layar utama.',
        image: '/images/pkg-workshop.jpg',
        publishedAt: '2026-11-28',
        status: 'published',
        createdAt: now,
      },
      {
        id: 3,
        title: 'Tren Corporate Gathering Hybrid dan Aktivitas Keluarga Akhir Pekan',
        slug: 'tren-corporate-gathering-dan-aktivitas-keluarga',
        category: 'Hospitality',
        author: 'Nadia Kusuma',
        summary:
          'Perusahaan kini memadukan sesi rapat tahunan dengan kegiatan ramah keluarga seperti Kids Cooking Class dan gala dinner santai.',
        content:
          'Menjelang penutup tahun, permintaan paket gathering perusahaan mengalami pergeseran menuju konsep yang lebih inklusif bagi keluarga karyawan. Melalui jaringan hotel Parador di Tangerang, Malang, Magelang, dan Bali, penyelenggara dapat menggabungkan sesi townhall pagi hari dengan aktivitas anak dan malam keakraban yang hangat.\n\nProgram seperti Little Chef di Vega Hotel menjadi salah satu favorit karena memberikan pengalaman edukatif bagi anak sementara orang tua mengikuti sesi networking.',
        image: '/images/pkg-corporate-gathering.jpg',
        publishedAt: '2026-12-03',
        status: 'published',
        createdAt: now,
      },
      {
        id: 4,
        title: 'Ekspansi Kenyamanan Menginap Bisnis di Koridor BSD dan Sunset Road Bali',
        slug: 'ekspansi-kenyamanan-menginap-bsd-bali',
        category: 'Properti',
        author: 'Tim Komunikasi Parador',
        summary:
          'Sinergi Starlet Hotel BSD dan Fame Hotel Sunset Road menjawab kebutuhan mobilitas tinggi pelancong bisnis maupun acara insentif.',
        content:
          'Mobilitas profesional antara pusat pameran bisnis di Tangerang dan destinasi insentif di Bali mendorong Parador Hotels menghadirkan standar layanan terhubung lintas kota. Tamu perusahaan dapat menikmati proses reservasi grup yang seragam serta kualitas kamar yang konsisten dari Starlet hingga Atria.',
        image: '/images/hotel-fame-sunset-bali.jpg',
        publishedAt: '2026-12-08',
        status: 'published',
        createdAt: now,
      },
    ],
    gallery: [
      {
        id: 1,
        title: 'Kawasan Terpadu Parador Gading Serpong',
        category: 'Arsitektur & Properti',
        hotelId: 2,
        caption: 'Pemandangan udara kompleks Atria Hotel, Atria Residences, dan Vega Hotel.',
        image: '/images/parador-aerial.jpeg',
        createdAt: now,
      },
      {
        id: 2,
        title: 'Grand Ballroom Pillarless',
        category: 'Ballroom & Venue',
        hotelId: 2,
        caption: 'Interior Grand Ballroom megah dengan pencahayaan kristal modern.',
        image: '/images/ballroom-cover.jpg',
        createdAt: now,
      },
      {
        id: 3,
        title: 'Global Business Forum Setup',
        category: 'Konferensi',
        hotelId: 2,
        caption: 'Penataan panggung konferensi berskala nasional dengan ratusan delegasi.',
        image: '/images/pkg-grand-ballroom.jpg',
        createdAt: now,
      },
      {
        id: 4,
        title: 'Executive Boardroom Atria',
        category: 'Ruang Rapat',
        hotelId: 1,
        caption: 'Ruang rapat pimpinan berdesain elegan dengan kapasitas 24 peserta.',
        image: '/images/pkg-executive-meeting.jpg',
        createdAt: now,
      },
      {
        id: 5,
        title: 'Corporate Family Gathering',
        category: 'Acara & Gathering',
        hotelId: 4,
        caption: 'Momen kebersamaan acara perusahaan lengkap dengan panggung hiburan.',
        image: '/images/pkg-corporate-gathering.jpg',
        createdAt: now,
      },
      {
        id: 6,
        title: 'Smart Meeting Glass Room',
        category: 'Ruang Rapat',
        hotelId: 8,
        caption: 'Ruang pertemuan ringkas bercahaya alami untuk kolaborasi tim.',
        image: '/images/pkg-smart-meeting.jpg',
        createdAt: now,
      },
      {
        id: 7,
        title: 'Teras Lounge Malam Parador',
        category: 'Fasilitas',
        hotelId: 3,
        caption: 'Area bersantai terbuka dengan pemandangan kota di malam hari.',
        image: '/images/about-parador.jpg',
        createdAt: now,
      },
      {
        id: 8,
        title: 'Little Chef Cooking Session',
        category: 'Aktivitas Keluarga',
        hotelId: 5,
        caption: 'Keceriaan peserta anak dalam kelas memasak bersama chef hotel.',
        image: '/images/pkg-kids-cooking.jpg',
        createdAt: now,
      },
    ],
    messages: [
      {
        id: 1,
        fullName: 'Andi Wijaya',
        email: 'andi.wijaya@nusantaratech.co.id',
        phone: '081298765432',
        subject: 'Atria Hotel Gading Serpong',
        message:
          'Halo tim MICE Parador, kami berencana mengadakan Annual Summit untuk 350 peserta pada bulan Februari 2027. Mohon informasi ketersediaan Grand Ballroom dan paket fullboard.',
        status: 'unread',
        createdAt: now,
      },
      {
        id: 2,
        fullName: 'Siti Rahmawati',
        email: 'siti.rahma@kreasievent.id',
        phone: '081345678901',
        subject: 'Fame Hotel Sunset Road Bali',
        message:
          'Ingin menanyakan penawaran Tropical Gathering untuk 120 tamu korporasi selama 3 hari 2 malam termasuk gala dinner.',
        status: 'read',
        createdAt: now,
      },
    ],
  };
}

class ParadorDatabase {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.load();
  }

  private load(): DatabaseSchema {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = createSeedData();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf-8');
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw) as DatabaseSchema;
  }

  private save() {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
  }

  getProfile(): CompanyProfile {
    return this.data.profile;
  }

  updateProfile(patch: Partial<CompanyProfile>): CompanyProfile {
    this.data.profile = {
      ...this.data.profile,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.profile;
  }

  findAdminByEmail(email: string): AdminRecord | undefined {
    return this.data.admins.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase()
    );
  }

  findAdminById(id: number): AdminRecord | undefined {
    return this.data.admins.find((a) => a.id === id);
  }

  getHotels(): HotelUnit[] {
    return [...this.data.hotels];
  }

  createHotel(item: Omit<HotelUnit, 'id' | 'createdAt'>): HotelUnit {
    const nextId =
      this.data.hotels.reduce((max, h) => Math.max(max, h.id), 0) + 1;
    const created: HotelUnit = {
      ...item,
      id: nextId,
      createdAt: new Date().toISOString(),
    };
    this.data.hotels.push(created);
    this.save();
    return created;
  }

  updateHotel(id: number, patch: Partial<HotelUnit>): HotelUnit | null {
    const idx = this.data.hotels.findIndex((h) => h.id === id);
    if (idx === -1) return null;
    this.data.hotels[idx] = { ...this.data.hotels[idx], ...patch, id };
    this.save();
    return this.data.hotels[idx];
  }

  deleteHotel(id: number): boolean {
    const before = this.data.hotels.length;
    this.data.hotels = this.data.hotels.filter((h) => h.id !== id);
    if (this.data.hotels.length === before) return false;
    this.save();
    return true;
  }

  getServices(): ServicePackage[] {
    return [...this.data.services];
  }

  createService(item: Omit<ServicePackage, 'id' | 'createdAt'>): ServicePackage {
    const nextId =
      this.data.services.reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const created: ServicePackage = {
      ...item,
      id: nextId,
      createdAt: new Date().toISOString(),
    };
    this.data.services.unshift(created);
    this.save();
    return created;
  }

  updateService(id: number, patch: Partial<ServicePackage>): ServicePackage | null {
    const idx = this.data.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    this.data.services[idx] = { ...this.data.services[idx], ...patch, id };
    this.save();
    return this.data.services[idx];
  }

  deleteService(id: number): boolean {
    const before = this.data.services.length;
    this.data.services = this.data.services.filter((s) => s.id !== id);
    if (this.data.services.length === before) return false;
    this.save();
    return true;
  }

  getArticles(onlyPublished = false): Article[] {
    const list = onlyPublished
      ? this.data.articles.filter((a) => a.status === 'published')
      : this.data.articles;
    return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  createArticle(item: Omit<Article, 'id' | 'createdAt'>): Article {
    const nextId =
      this.data.articles.reduce((max, a) => Math.max(max, a.id), 0) + 1;
    const created: Article = {
      ...item,
      id: nextId,
      createdAt: new Date().toISOString(),
    };
    this.data.articles.unshift(created);
    this.save();
    return created;
  }

  updateArticle(id: number, patch: Partial<Article>): Article | null {
    const idx = this.data.articles.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    this.data.articles[idx] = { ...this.data.articles[idx], ...patch, id };
    this.save();
    return this.data.articles[idx];
  }

  deleteArticle(id: number): boolean {
    const before = this.data.articles.length;
    this.data.articles = this.data.articles.filter((a) => a.id !== id);
    if (this.data.articles.length === before) return false;
    this.save();
    return true;
  }

  getGallery(): GalleryItem[] {
    return [...this.data.gallery];
  }

  createGallery(item: Omit<GalleryItem, 'id' | 'createdAt'>): GalleryItem {
    const nextId =
      this.data.gallery.reduce((max, g) => Math.max(max, g.id), 0) + 1;
    const created: GalleryItem = {
      ...item,
      id: nextId,
      createdAt: new Date().toISOString(),
    };
    this.data.gallery.unshift(created);
    this.save();
    return created;
  }

  updateGallery(id: number, patch: Partial<GalleryItem>): GalleryItem | null {
    const idx = this.data.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    this.data.gallery[idx] = { ...this.data.gallery[idx], ...patch, id };
    this.save();
    return this.data.gallery[idx];
  }

  deleteGallery(id: number): boolean {
    const before = this.data.gallery.length;
    this.data.gallery = this.data.gallery.filter((g) => g.id !== id);
    if (this.data.gallery.length === before) return false;
    this.save();
    return true;
  }

  getMessages(): ContactMessage[] {
    return [...this.data.messages].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  createMessage(
    item: Omit<ContactMessage, 'id' | 'status' | 'createdAt'>
  ): ContactMessage {
    const nextId =
      this.data.messages.reduce((max, m) => Math.max(max, m.id), 0) + 1;
    const created: ContactMessage = {
      ...item,
      id: nextId,
      status: 'unread',
      createdAt: new Date().toISOString(),
    };
    this.data.messages.unshift(created);
    this.save();
    return created;
  }

  updateMessageStatus(
    id: number,
    status: ContactMessage['status']
  ): ContactMessage | null {
    const idx = this.data.messages.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    this.data.messages[idx] = { ...this.data.messages[idx], status };
    this.save();
    return this.data.messages[idx];
  }

  deleteMessage(id: number): boolean {
    const before = this.data.messages.length;
    this.data.messages = this.data.messages.filter((m) => m.id !== id);
    if (this.data.messages.length === before) return false;
    this.save();
    return true;
  }

  getSummary(): DashboardSummary {
    return {
      totalHotels: this.data.hotels.length,
      totalServices: this.data.services.length,
      totalArticles: this.data.articles.length,
      publishedArticles: this.data.articles.filter((a) => a.status === 'published')
        .length,
      totalGallery: this.data.gallery.length,
      totalMessages: this.data.messages.length,
      unreadMessages: this.data.messages.filter((m) => m.status === 'unread').length,
    };
  }
}

export const db = new ParadorDatabase();
