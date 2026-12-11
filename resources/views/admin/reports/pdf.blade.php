<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <style>
        .header p { margin: 0; font-size: 9px; color: #cbd5e1; }
        h2 { font-size: 10px; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
        th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; }
        .right { text-align: right; }
    </style>
</head>
<body>
    <div class="header">
        <h1>{{ strtoupper($profile->company_name ?? 'PARADOR HOTELS & RESORTS MANAGEMENT') }}</h1>
        <p>{{ $profile->address ?? '' }} | Telp: {{ $profile->phone ?? '' }}</p>
        <p>Dicetak pada: {{ date('d-m-Y H:i') }}</p>
    </div>

    @if($type === 'services')
        <h2>LAPORAN DATA PRODUK &amp; LAYANAN MICE</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Nama Paket / Venue</th><th>Unit Hotel</th><th>Kategori</th><th class="right">Pax</th><th class="right">Harga Mulai</th></tr>
            </thead>
            <tbody>
                @foreach($services as $i => $s)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $s->title }}</td>
                    <td>{{ $s->hotelUnit->name ?? '-' }}</td>
                    <td>{{ $s->category }}</td>
                    <td class="right">{{ $s->capacity_pax }}</td>
                    <td class="right">Rp {{ number_format($s->price_start, 0, ',', '.') }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    @elseif($type === 'articles')
        <h2>LAPORAN DATA ARTIKEL &amp; BERITA</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Judul Artikel</th><th>Kategori</th><th>Penulis</th><th>Tanggal</th></tr>
            </thead>
            <tbody>
                @foreach($articles as $i => $a)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $a->title }}</td>
                    <td>{{ $a->category }}</td>
                    <td>{{ $a->author }}</td>
                    <td>{{ $a->published_at }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    @else
        <h2>LAPORAN DATA UNIT HOTEL PARADOR</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Nama Unit Hotel</th><th>Merek</th><th>Kota</th><th>Telepon</th></tr>
            </thead>
            <tbody>
                @foreach($hotels as $i => $h)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $h->name }}</td>
                    <td>{{ $h->brand }}</td>
                    <td>{{ $h->city }}</td>
                    <td>{{ $h->phone }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    @endif
</body>
</html>
