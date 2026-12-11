@extends('layouts.admin')
@section('page_title', 'Profil Perusahaan')

@section('content')
<form action="{{ route('admin.profile.update') }}" method="POST" enctype="multipart/form-data" class="card border shadow-none p-4">
    @csrf
    @method('PUT')

    <div class="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom">
        <h2 class="h6 fw-bold mb-0">Edit Profil Perusahaan</h2>
        <button type="submit" class="btn btn-parador btn-sm px-4">Simpan Profil</button>
    </div>

    <div class="row g-3 mb-3">
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Nama Perusahaan</label>
            <input type="text" name="company_name" value="{{ old('company_name', $profile->company_name) }}" class="form-control form-control-sm @error('company_name') is-invalid @enderror">
            @error('company_name') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Brand Mark</label>
            <input type="text" name="brand_mark" value="{{ old('brand_mark', $profile->brand_mark) }}" class="form-control form-control-sm @error('brand_mark') is-invalid @enderror">
            @error('brand_mark') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Tagline Hero</label>
            <input type="text" name="hero_tagline" value="{{ old('hero_tagline', $profile->hero_tagline) }}" class="form-control form-control-sm @error('hero_tagline') is-invalid @enderror">
            @error('hero_tagline') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Judul Hero</label>
            <input type="text" name="hero_title" value="{{ old('hero_title', $profile->hero_title) }}" class="form-control form-control-sm @error('hero_title') is-invalid @enderror">
            @error('hero_title') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
    </div>

    <div class="mb-3">
        <label class="form-label small fw-semibold text-uppercase">Deskripsi Hero</label>
        <textarea name="hero_description" rows="2" class="form-control form-control-sm @error('hero_description') is-invalid @enderror">{{ old('hero_description', $profile->hero_description) }}</textarea>
        @error('hero_description') <div class="invalid-feedback">{{ $message }}</div> @enderror
    </div>

    <div class="row g-3 mb-3">
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Hero Baru (Opsional)</label>
            <input type="file" name="hero_image_file" accept="image/*" class="form-control form-control-sm @error('hero_image_file') is-invalid @enderror">
            <p class="small text-secondary mt-1 mb-0">Saat ini: {{ $profile->hero_image }}</p>
            @error('hero_image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Tentang Kami Baru (Opsional)</label>
            <input type="file" name="about_image_file" accept="image/*" class="form-control form-control-sm @error('about_image_file') is-invalid @enderror">
            <p class="small text-secondary mt-1 mb-0">Saat ini: {{ $profile->about_image }}</p>
            @error('about_image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
    </div>

    <div class="row g-3 mb-3">
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Judul Tentang Kami</label>
            <input type="text" name="about_title" value="{{ old('about_title', $profile->about_title) }}" class="form-control form-control-sm @error('about_title') is-invalid @enderror">
            @error('about_title') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Pengalaman</label>
            <input type="text" name="about_experience_years" value="{{ old('about_experience_years', $profile->about_experience_years) }}" class="form-control form-control-sm @error('about_experience_years') is-invalid @enderror">
            @error('about_experience_years') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
    </div>

    <div class="mb-3">
        <label class="form-label small fw-semibold text-uppercase">Deskripsi Tentang Kami</label>
        <textarea name="about_description" rows="3" class="form-control form-control-sm @error('about_description') is-invalid @enderror">{{ old('about_description', $profile->about_description) }}</textarea>
        @error('about_description') <div class="invalid-feedback">{{ $message }}</div> @enderror
    </div>

    <div class="row g-3 mb-3">
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Visi</label>
            <textarea name="vision" rows="3" class="form-control form-control-sm @error('vision') is-invalid @enderror">{{ old('vision', $profile->vision) }}</textarea>
            @error('vision') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Misi</label>
            <textarea name="mission" rows="3" class="form-control form-control-sm @error('mission') is-invalid @enderror">{{ old('mission', $profile->mission) }}</textarea>
            @error('mission') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
    </div>

    <div class="row g-3 mb-3">
        <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold">Properti</label>
            <input type="text" name="stat_hotels" value="{{ old('stat_hotels', $profile->stat_hotels) }}" class="form-control form-control-sm">
        </div>
        <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold">Ruang Rapat</label>
            <input type="text" name="stat_meeting_rooms" value="{{ old('stat_meeting_rooms', $profile->stat_meeting_rooms) }}" class="form-control form-control-sm">
        </div>
        <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold">Kapasitas Pax</label>
            <input type="text" name="stat_max_pax" value="{{ old('stat_max_pax', $profile->stat_max_pax) }}" class="form-control form-control-sm">
        </div>
        <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold">Tamu Puas</label>
            <input type="text" name="stat_guests" value="{{ old('stat_guests', $profile->stat_guests) }}" class="form-control form-control-sm">
        </div>
    </div>

    <div class="row g-3">
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Alamat</label>
            <input type="text" name="address" value="{{ old('address', $profile->address) }}" class="form-control form-control-sm">
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Telepon</label>
            <input type="text" name="phone" value="{{ old('phone', $profile->phone) }}" class="form-control form-control-sm">
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Email</label>
            <input type="email" name="email" value="{{ old('email', $profile->email) }}" class="form-control form-control-sm @error('email') is-invalid @enderror">
            @error('email') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>
        <div class="col-md-6">
            <label class="form-label small fw-semibold text-uppercase">Jam Operasional</label>
            <input type="text" name="operating_hours" value="{{ old('operating_hours', $profile->operating_hours) }}" class="form-control form-control-sm">
        </div>
    </div>
</form>
@endsection
