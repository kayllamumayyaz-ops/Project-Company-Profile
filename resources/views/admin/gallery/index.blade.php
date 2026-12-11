@extends('layouts.admin')
@section('page_title', 'Galeri Foto')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Galeri Foto</h2>
    <a href="{{ route('admin.gallery.create') }}" class="btn btn-parador btn-sm px-3">+ Tambah Foto</a>
</div>

<div class="row g-3">
    @forelse($items as $item)
    <div class="col-sm-6 col-lg-3">
        <div class="card border shadow-none h-100">
            <img src="{{ asset($item->image) }}" alt="{{ $item->title }}" class="card-img-top" style="height: 165px; object-fit: cover;">
            <div class="card-body d-flex flex-column p-3">
                <p class="small text-secondary mb-1">{{ $item->category }}</p>
                <h3 class="h6 fw-bold mb-1">{{ $item->title }}</h3>
                <p class="small text-secondary flex-grow-1 mb-3">{{ $item->caption }}</p>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <a href="{{ route('admin.gallery.edit', $item) }}" class="btn btn-outline-secondary btn-sm">Edit</a>
                    <form action="{{ route('admin.gallery.destroy', $item) }}" method="POST" onsubmit="return confirm('Hapus foto ini?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    @empty
    <div class="col-12">
        <div class="card border shadow-none p-4 text-center text-secondary small">Belum ada data galeri.</div>
    </div>
    @endforelse
</div>
@endsection
