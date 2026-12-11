@extends('layouts.admin')
@section('page_title', 'Produk & Layanan')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Produk &amp; Layanan MICE</h2>
    <a href="{{ route('admin.services.create') }}" class="btn btn-parador btn-sm px-3">+ Tambah Paket</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Foto</th>
                    <th>Nama Paket</th>
                    <th>Unit Hotel</th>
                    <th>Kategori</th>
                    <th>Pax</th>
                    <th>Harga</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                @forelse($services as $svc)
                <tr>
                    <td class="ps-3">
                        <img src="{{ asset($svc->image) }}" alt="{{ $svc->title }}" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold">{{ $svc->title }}</td>
                    <td>{{ $svc->hotelUnit->name ?? '-' }}</td>
                    <td>{{ $svc->category }}</td>
                    <td>{{ $svc->capacity_pax }}</td>
                    <td>Rp {{ number_format($svc->price_start, 0, ',', '.') }}</td>
                    <td class="text-end pe-3">
                        <a href="{{ route('admin.services.edit', $svc) }}" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="{{ route('admin.services.destroy', $svc) }}" method="POST" class="d-inline" onsubmit="return confirm('Hapus paket layanan ini?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="7" class="text-center text-secondary py-4">Belum ada data produk &amp; layanan.</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
