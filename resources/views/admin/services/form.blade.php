@extends('layouts.admin')
@section('page_title', $service->exists ? 'Edit Produk & Layanan' : 'Tambah Produk & Layanan')

@section('content')
<div class="card border shadow-none p-4" style="max-width: 720px;">
    <form action="{{ $service->exists ? route('admin.services.update', $service) : route('admin.services.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @if($service->exists) @method('PUT') @endif

        <div class="row g-3 mb-3">
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Nama Paket / Venue</label>
                <input type="text" name="title" value="{{ old('title', $service->title) }}" class="form-control form-control-sm @error('title') is-invalid @enderror">
                @error('title') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
            <div class="col-sm-6">
                <label class="form-label small fw-semibold text-uppercase">Unit Hotel</label>
                <select name="hotel_unit_id" class="form-select form-select-sm @error('hotel_unit_id') is-invalid @enderror">
                    @foreach($hotels as $h)
                        <option value="{{ $h->id }}" {{ old('hotel_unit_id', $service->hotel_unit_id) == $h->id ? 'selected' : '' }}>{{ $h->name }}</option>
                    @endforeach
                </select>
                @error('hotel_unit_id') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
        </div>

        <div class="row g-3 mb-3">
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Kategori</label>
                <select name="category" class="form-select form-select-sm">
                    @foreach(['Paket Rapat', 'Venue', 'Gathering', 'Perayaan', 'Kids Activity'] as $cat)
                        <option value="{{ $cat }}" {{ old('category', $service->category) === $cat ? 'selected' : '' }}>{{ $cat }}</option>
                    @endforeach
                </select>
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Kapasitas (Pax)</label>
                <input type="number" name="capacity_pax" value="{{ old('capacity_pax', $service->capacity_pax ?? 100) }}" class="form-control form-control-sm @error('capacity_pax') is-invalid @enderror">
                @error('capacity_pax') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Harga Mulai (Rp)</label>
                <input type="number" name="price_start" value="{{ old('price_start', $service->price_start ?? 350000) }}" class="form-control form-control-sm @error('price_start') is-invalid @enderror">
                @error('price_start') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Ringkasan</label>
            <input type="text" name="summary" value="{{ old('summary', $service->summary) }}" class="form-control form-control-sm @error('summary') is-invalid @enderror">
            @error('summary') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Deskripsi Lengkap</label>
            <textarea name="description" rows="3" class="form-control form-control-sm @error('description') is-invalid @enderror">{{ old('description', $service->description) }}</textarea>
            @error('description') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Daftar Fasilitas (1 per baris)</label>
            <textarea name="facilities" rows="3" class="form-control form-control-sm">{{ old('facilities', $service->facilities) }}</textarea>
        </div>

        <div class="mb-4">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Layanan</label>
            @if($service->image)
                <div class="mb-2">
                    <img src="{{ asset($service->image) }}" alt="{{ $service->title }}" class="rounded border" style="height: 85px; object-fit: cover;">
                </div>
            @endif
            <input type="file" name="image_file" accept="image/*" class="form-control form-control-sm @error('image_file') is-invalid @enderror">
            <input type="hidden" name="image" value="{{ old('image', $service->image ?: '/images/pkg-meeting-room.jpg') }}">
            @error('image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="d-flex gap-2">
            <button type="submit" class="btn btn-parador btn-sm px-4">Simpan</button>
            <a href="{{ route('admin.services.index') }}" class="btn btn-outline-secondary btn-sm px-3">Batal</a>
        </div>
    </form>
</div>
@endsection
