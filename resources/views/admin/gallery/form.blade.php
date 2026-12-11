@extends('layouts.admin')
@section('page_title', $item->exists ? 'Edit Foto Galeri' : 'Tambah Foto Galeri')

@section('content')
<div class="card border shadow-none p-4" style="max-width: 640px;">
    <form action="{{ $item->exists ? route('admin.gallery.update', $item) : route('admin.gallery.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @if($item->exists) @method('PUT') @endif

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Judul Foto</label>
            <input type="text" name="title" value="{{ old('title', $item->title) }}" class="form-control form-control-sm @error('title') is-invalid @enderror">
            @error('title') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="row g-3 mb-3">
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Kategori</label>
                <input type="text" name="category" value="{{ old('category', $item->category ?? 'Ballroom & Venue') }}" class="form-control form-control-sm">
            </div>
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Unit Hotel</label>
                <select name="hotel_unit_id" class="form-select form-select-sm">
                    <option value="">Umum / Korporat</option>
                    @foreach($hotels as $h)
                        <option value="{{ $h->id }}" {{ old('hotel_unit_id', $item->hotel_unit_id) == $h->id ? 'selected' : '' }}>{{ $h->name }}</option>
                    @endforeach
                </select>
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Keterangan</label>
            <textarea name="caption" rows="2" class="form-control form-control-sm @error('caption') is-invalid @enderror">{{ old('caption', $item->caption) }}</textarea>
            @error('caption') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-4">
            <label class="form-label small fw-semibold text-uppercase">Upload File Gambar</label>
            @if($item->image)
                <div class="mb-2">
                    <img src="{{ asset($item->image) }}" alt="{{ $item->title }}" class="rounded border" style="height: 85px; object-fit: cover;">
                </div>
            @endif
            <input type="file" name="image_file" accept="image/*" class="form-control form-control-sm @error('image_file') is-invalid @enderror">
            <input type="hidden" name="image" value="{{ old('image', $item->image ?: '/images/ballroom-cover.jpg') }}">
            @error('image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="d-flex gap-2">
            <button type="submit" class="btn btn-parador btn-sm px-4">Simpan</button>
            <a href="{{ route('admin.gallery.index') }}" class="btn btn-outline-secondary btn-sm px-3">Batal</a>
        </div>
    </form>
</div>
@endsection
