@extends('layouts.admin')
@section('page_title', 'Laporan PDF')

@section('content')
<div class="card border shadow-none p-3 mb-4">
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-3">
        <form method="GET" action="{{ route('admin.reports.index') }}" class="d-flex flex-wrap align-items-end gap-3">
            <div>
                <label class="form-label small fw-semibold text-uppercase mb-1">Jenis Laporan</label>
                <select name="type" onchange="this.form.submit()" class="form-select form-select-sm" style="min-width: 240px;">
                    <option value="services" {{ $type === 'services' ? 'selected' : '' }}>Produk &amp; Layanan MICE</option>
                    <option value="articles" {{ $type === 'articles' ? 'selected' : '' }}>Artikel &amp; Berita</option>
                    <option value="hotels" {{ $type === 'hotels' ? 'selected' : '' }}>Unit Hotel Parador</option>
                </select>
            </div>
        </form>

        <a href="{{ route('admin.reports.pdf', ['type' => $type, 'category' => $category]) }}" class="btn btn-parador btn-sm px-4 py-2">
            Export PDF
        </a>
    </div>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        @if($type === 'services')
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Nama Paket</th>
                    <th>Hotel</th>
                    <th>Kategori</th>
                    <th class="text-end">Pax</th>
                    <th class="text-end pe-3">Harga</th>
                </tr>
            </thead>
            <tbody>
                @foreach($services as $i => $s)
                <tr>
                    <td class="ps-3">{{ $i + 1 }}</td>
                    <td class="fw-medium">{{ $s->title }}</td>
                    <td>{{ $s->hotelUnit->name ?? '-' }}</td>
                    <td>{{ $s->category }}</td>
                    <td class="text-end">{{ $s->capacity_pax }}</td>
                    <td class="text-end pe-3">Rp {{ number_format($s->price_start, 0, ',', '.') }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
        @elseif($type === 'articles')
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Penulis</th>
                    <th class="pe-3">Tanggal</th>
                </tr>
            </thead>
            <tbody>
                @foreach($articles as $i => $a)
                <tr>
                    <td class="ps-3">{{ $i + 1 }}</td>
                    <td class="fw-medium">{{ $a->title }}</td>
                    <td>{{ $a->category }}</td>
                    <td>{{ $a->author }}</td>
                    <td class="pe-3">{{ $a->published_at }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
        @else
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Nama Hotel</th>
                    <th>Merek</th>
                    <th>Kota</th>
                    <th class="pe-3">Telepon</th>
                </tr>
            </thead>
            <tbody>
                @foreach($hotels as $i => $h)
                <tr>
                    <td class="ps-3">{{ $i + 1 }}</td>
                    <td class="fw-medium">{{ $h->name }}</td>
                    <td>{{ $h->brand }}</td>
                    <td>{{ $h->city }}</td>
                    <td class="pe-3">{{ $h->phone }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
        @endif
    </div>
</div>
@endsection
