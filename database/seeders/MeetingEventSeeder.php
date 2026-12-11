<?php

namespace Database\Seeders;

use App\Models\HotelUnit;
use App\Models\ServicePackage;
use Illuminate\Database\Seeder;

class MeetingEventSeeder extends Seeder
{
    public function run(): void
    {
        $hotels = [
            ['Atria Hotel Magelang', 'atria-hotel-magelang', 'Atria Hotels', 'Magelang, Jawa Tengah', 'Gedung utama dan fasilitas akomodasi Atria Hotel Magelang.', 'Hotel bintang 4 strategis dekat kawasan wisata Candi Borobudur dengan ballroom megah.', 'Jl. Jend. Sudirman No. 42, Magelang', '(0293) 321 9999', '/images/hotel-atria-magelang.jpg'],
            ['Atria Hotel Gading Serpong', 'atria-hotel-gading-serpong', 'Atria Hotels', 'Tangerang, Banten', 'Gedung utama dan fasilitas MICE Atria Hotel Gading Serpong.', 'Flagship hotel bintang 4 di jantung Gading Serpong dengan Grand Ballroom berkapasitas 1.000 tamu.', 'Jl. Gading Serpong Boulevard Kav. 2, Tangerang', '(021) 2921 5999', '/images/hotel-atria-gading-serpong.jpg'],
            ['Atria Hotel Residences Gading Serpong', 'atria-hotel-residences-gading-serpong', 'Atria Residences', 'Tangerang, Banten', 'Gedung Atria Hotel Residences Gading Serpong.', 'Apartemen servis modern untuk hunian jangka panjang maupun pertemuan eksklusif.', 'Jl. Boulevard Gading Serpong Kav. 1, Tangerang', '(021) 3972 8999', '/images/hotel-atria-residences.jpg'],
            ['Atria Hotel Malang', 'atria-hotel-malang', 'Atria Hotels', 'Malang, Jawa Timur', 'Gedung utama Atria Hotel Malang.', 'Menggabungkan keramahan Jawa Timur dengan fasilitas konferensi berstandar internasional.', 'Jl. Letjen S. Parman No. 87-89, Malang', '(0341) 409 999', '/images/hotel-atria-malang.jpg'],
            ['Vega Hotel Gading Serpong', 'vega-hotel-gading-serpong', 'Vega Hotel', 'Tangerang, Banten', 'Gedung utama Vega Hotel Gading Serpong.', 'Hotel bisnis dinamis dengan ruang pertemuan fleksibel dan aktivitas keluarga.', 'CBD Gading Serpong Lot #2, Tangerang', '(021) 2920 5999', '/images/hotel-vega-gading-serpong.jpg'],
            ['Fame Hotel Gading Serpong', 'fame-hotel-gading-serpong', 'Fame Hotels', 'Tangerang, Banten', 'Gedung Fame Hotel Gading Serpong.', 'Hotel tematik penuh gaya untuk workshop kreatif dan perayaan sosial.', 'Jl. Boulevard Gading Serpong Kav. 30, Tangerang', '(021) 5999 0888', '/images/hotel-fame-gading-serpong.jpg'],
            ['Fame Hotel Sunset Road Bali', 'fame-hotel-sunset-road-bali', 'Fame Hotels', 'Kuta, Bali', 'Gedung Fame Hotel Sunset Road Bali.', 'Menghadirkan paket tropical gathering dan meeting insentif di Sunset Road Bali.', 'Jl. Sunset Road No. 9, Kuta, Bali', '(0361) 472 7999', '/images/hotel-fame-sunset-bali.jpg'],
            ['Starlet Hotel Serpong', 'starlet-hotel-serpong', 'Starlet Hotels', 'Tangerang, Banten', 'Gedung Starlet Hotel Serpong.', 'Hotel ekonomis modern dengan ruang smart meeting ringkas.', 'Jl. Raya Serpong KM. 7 No. 35, Tangerang Selatan', '(021) 5315 8999', '/images/hotel-starlet-serpong.jpg'],
            ['Starlet Hotel BSD', 'starlet-hotel-bsd', 'Starlet Hotels', 'BSD City, Tangerang', 'Gedung Starlet Hotel BSD.', 'Berlokasi dekat ICE BSD City dengan fasilitas briefing room profesional.', 'Jl. BSD Boulevard Utara SC II.5, BSD City', '(021) 5089 8999', '/images/hotel-starlet-bsd.jpg'],
        ];

        foreach ($hotels as $h) {
            HotelUnit::updateOrCreate(
                ['slug' => $h[1]],
                [
                    'name' => $h[0],
                    'brand' => $h[2],
                    'city' => $h[3],
                    'short_description' => $h[4],
                    'description' => $h[5],
                    'address' => $h[6],
                    'phone' => $h[7],
                    'image' => $h[8],
                ]
            );
        }

        $atriaGs = HotelUnit::where('slug', 'atria-hotel-gading-serpong')->first();
        if ($atriaGs) {
            ServicePackage::updateOrCreate(
                ['slug' => 'half-day-meeting-package-atria-gs'],
                [
                    'hotel_unit_id' => $atriaGs->id,
                    'title' => 'Half Day Meeting Package',
                    'category' => 'Paket Rapat',
                    'capacity_pax' => 120,
                    'price_start' => 425000,
                    'summary' => 'Fasilitas rapat profesional setengah hari lengkap dengan coffee break dan proyektor kelas bisnis.',
                    'description' => 'Dirancang untuk rapat manajemen, presentasi klien, atau rapat koordinasi setengah hari (4 jam) termasuk coffee break dan makan siang.',
                    'facilities' => "Ruang rapat 4 jam\n1x Coffee Break & 1x Lunch Buffet\nProyektor HD & Sound System",
                    'image' => '/images/pkg-meeting-room.jpg',
                    'is_featured' => true,
                ]
            );

            ServicePackage::updateOrCreate(
                ['slug' => 'grand-ballroom-venue-atria-gs'],
                [
                    'hotel_unit_id' => $atriaGs->id,
                    'title' => 'Grand Ballroom Venue',
                    'category' => 'Venue',
                    'capacity_pax' => 1000,
                    'price_start' => 45000000,
                    'summary' => 'Ruang pertemuan dan perjamuan mewah untuk menjamu acara perusahaan skala besar.',
                    'description' => 'Grand Ballroom Atria Hotel Gading Serpong tanpa pilar berkapasitas hingga 1.000 tamu untuk konferensi dan gala dinner.',
                    'facilities' => "Kapasitas hingga 1.000 tamu\nRuang VIP & Foyer Eksklusif\nSistem Audio Visual & Panggung",
                    'image' => '/images/pkg-grand-ballroom.jpg',
                    'is_featured' => true,
                ]
            );
        }
    }
}
