@extends('layouts.admin')
@section('page_title', 'Unit Hotel')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Unit Hotel</h2>
    <a href="{{ route('admin.hotels.create') }}" class="btn btn-parador btn-sm px-3">+ Tambah Unit Hotel</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Foto</th>
                    <th>Nama Hotel</th>
                    <th>Merek</th>
                    <th>Kota</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                @forelse($hotels as $hotel)
                <tr>
                    <td class="ps-3">
                        <img src="{{ asset($hotel->image) }}" alt="{{ $hotel->name }}" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold">{{ $hotel->name }}</td>
                    <td>{{ $hotel->brand }}</td>
                    <td>{{ $hotel->city }}</td>
                    <td class="text-end pe-3">
                        <a href="{{ route('admin.hotels.edit', $hotel) }}" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="{{ route('admin.hotels.destroy', $hotel) }}" method="POST" class="d-inline" onsubmit="return confirm('Hapus unit hotel ini?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="5" class="text-center text-secondary py-4">Belum ada data unit hotel.</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
