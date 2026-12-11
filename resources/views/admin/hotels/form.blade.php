@extends('layouts.admin')
@section('page_title', $hotel->exists ? 'Edit Unit Hotel' : 'Tambah Unit Hotel')

@section('content')
<div class="card border shadow-none p-4" style="max-width: 720px;">
    <form action="{{ $hotel->exists ? route('admin.hotels.update', $hotel) : route('admin.hotels.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @if($hotel->exists) @method('PUT') @endif

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Nama Unit Hotel</label>
            <input type="text" name="name" value="{{ old('name', $hotel->name) }}" class="form-control form-control-sm @error('name') is-invalid @enderror">
            @error('name') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="row g-3 mb-3">
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Merek</label>
                <input type="text" name="brand" value="{{ old('brand', $hotel->brand ?? 'Atria Hotels') }}" class="form-control form-control-sm @error('brand') is-invalid @enderror">
                @error('brand') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Kota</label>
                <input type="text" name="city" value="{{ old('city', $hotel->city) }}" class="form-control form-control-sm @error('city') is-invalid @enderror">
                @error('city') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Alamat</label>
            <input type="text" name="address" value="{{ old('address', $hotel->address) }}" class="form-control form-control-sm @error('address') is-invalid @enderror">
            @error('address') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Telepon</label>
            <input type="text" name="phone" value="{{ old('phone', $hotel->phone) }}" class="form-control form-control-sm @error('phone') is-invalid @enderror">
            @error('phone') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Deskripsi Singkat</label>
            <input type="text" name="short_description" value="{{ old('short_description', $hotel->short_description) }}" class="form-control form-control-sm @error('short_description') is-invalid @enderror">
            @error('short_description') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Deskripsi Lengkap</label>
            <textarea name="description" rows="3" class="form-control form-control-sm">{{ old('description', $hotel->description) }}</textarea>
        </div>

        <div class="mb-4">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Unit Hotel</label>
            @if($hotel->image)
                <div class="mb-2">
                    <img src="{{ asset($hotel->image) }}" alt="{{ $hotel->name }}" class="rounded border" style="height: 85px; object-fit: cover;">
                </div>
            @endif
            <input type="file" name="image_file" accept="image/*" class="form-control form-control-sm @error('image_file') is-invalid @enderror">
            <input type="hidden" name="image" value="{{ old('image', $hotel->image ?: '/images/atria-serpong.jpg') }}">
            @error('image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="d-flex gap-2">
            <button type="submit" class="btn btn-parador btn-sm px-4">Simpan</button>
            <a href="{{ route('admin.hotels.index') }}" class="btn btn-outline-secondary btn-sm px-3">Batal</a>
        </div>
    </form>
</div>
@endsection
