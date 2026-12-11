<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\CompanyProfile;
use App\Models\ContactMessage;
use App\Models\Gallery;
use App\Models\HotelUnit;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@parador-hotels.com'],
            [
                'name' => 'Administrator Parador',
                'password' => Hash::make('admin123'),
                'role' => 'Super Admin',
            ]
        );

        CompanyProfile::firstOrCreate([], [
            'company_name' => 'Parador Hotels & Resorts Management',
            'brand_mark' => 'PARADOR HOTELS',
            'hero_tagline' => 'PARADOR HOTELS & RESORTS',
            'hero_title' => 'Redefining Luxury & Hospitality',
            'hero_description' => 'Menghadirkan kenyamanan menginap berkelas dunia, ruang pertemuan bisnis modern, serta ruang perjamuan elegan di destinasi paling strategis di Indonesia.',
            'hero_image' => '/images/parador-hero.jpg',
            'about_title' => 'Dedikasi Terhadap Kenyamanan & Kemewahan',
            'about_description' => 'Parador Hotels & Resorts Management adalah perusahaan manajemen perhotelan terpercaya yang mengelola berbagai merek properti ternama seperti Atria Hotels, Vega Hotel, Fame Hotels, dan Starlet Hotels.',
            'about_experience_years' => '10+ Tahun',
            'about_image' => '/images/about-parador.jpg',
            'vision' => 'Menjadi perusahaan manajemen perhotelan paling terkemuka dan terpercaya di Indonesia yang dikenal atas keunggulan inovasi dan pelayanan hangat.',
            'mission' => "Mewujudkan standar pelayanan terbaik yang konsisten bagi seluruh tamu.\nMenyediakan ruang pertemuan bisnis dan acara sosial yang modern serta relevan.\nMemberikan nilai tambah berkelanjutan bagi para pemilik properti dan mitra bisnis.",
            'address' => 'Soho Edition Gading Serpong, Jl. Boulevard Raya Gading Serpong, Tangerang, Banten 15810',
            'phone' => '(021) 5421 7000 / +62 811 1901 7000',
            'email' => 'info@parador-hotels.com',
            'operating_hours' => 'Senin - Jumat: 08.00 - 18.00 WIB',
            'stat_hotels' => '9+',
            'stat_meeting_rooms' => '30+',
            'stat_max_pax' => '1000+',
            'stat_guests' => '100k+',
        ]);

        $this->call(MeetingEventSeeder::class);

        $atriaGs = HotelUnit::where('slug', 'atria-hotel-gading-serpong')->first();

        Article::updateOrCreate(
            ['slug' => 'standar-baru-layanan-mice-gading-serpong'],
            [
                'title' => 'Standar Baru Layanan MICE Terpadu di Kawasan Gading Serpong',
                'category' => 'Berita Perusahaan',
                'author' => 'Tim Komunikasi Parador',
                'summary' => 'Parador Hotels & Resorts memperkuat fasilitas konferensi berkapasitas besar dengan teknologi audio-visual terkini.',
                'content' => 'Parador Hotels & Resorts Management terus berinovasi menghadirkan fasilitas MICE adaptif di Atria Hotel Gading Serpong dengan dukungan tim banquet tersertifikasi.',
                'image' => '/images/parador-aerial.jpeg',
                'published_at' => '2026-11-18',
                'status' => 'published',
            ]
        );

        Gallery::firstOrCreate(
            ['title' => 'Grand Ballroom Pillarless'],
            [
                'category' => 'Ballroom & Venue',
                'hotel_unit_id' => $atriaGs?->id,
                'caption' => 'Interior Grand Ballroom megah dengan pencahayaan kristal modern.',
                'image' => '/images/ballroom-cover.jpg',
            ]
        );

        ContactMessage::firstOrCreate(
            ['email' => 'andi.wijaya@nusantaratech.co.id'],
            [
                'full_name' => 'Andi Wijaya',
                'phone' => '081298765432',
                'subject' => 'Atria Hotel Gading Serpong',
                'message' => 'Mohon informasi ketersediaan Grand Ballroom untuk Annual Summit 350 peserta.',
                'status' => 'unread',
            ]
        );
    }
}
