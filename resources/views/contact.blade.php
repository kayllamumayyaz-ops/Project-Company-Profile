@extends('layouts.app')

@section('content')
<section class="hero-banner py-5 text-center">
    <img src="{{ asset($profile->hero_image) }}" alt="Hubungi Kami" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">Get In Touch</p>
        <h1 class="h2 heading-serif mb-2">Hubungi Kami</h1>
        <p class="small text-light opacity-75 mb-0">Tim reservasi dan MICE Specialist siap membantu kebutuhan acara Anda.</p>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="row g-5">
            <div class="col-lg-5">
                <h2 class="h4 heading-serif mb-4">{{ $profile->company_name }}</h2>
                <div class="d-grid gap-3">
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Alamat Kantor</p>
                        <p class="text-secondary mb-0">{{ $profile->address }}</p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Telepon &amp; WhatsApp</p>
                        <p class="text-secondary mb-0">{{ $profile->phone }}</p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Email Resmi</p>
                        <p class="text-secondary mb-0">{{ $profile->email }}</p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Jam Operasional</p>
                        <p class="text-secondary mb-0">{{ $profile->operating_hours }}</p>
                    </div>
                </div>
            </div>

            <div class="col-lg-7">
                <div class="card-parador p-4">
                    <h2 class="h6 fw-bold text-uppercase mb-4">Kirim Pesan / Permintaan Penawaran</h2>

                    @if(session('success'))
                        <div class="alert alert-success small">{{ session('success') }}</div>
                    @endif

                    <form action="{{ route('contact.submit') }}" method="POST">
                        @csrf
                        <div class="row g-3 mb-3">
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Nama Lengkap</label>
                                <input type="text" name="full_name" value="{{ old('full_name') }}" class="form-control form-control-sm @error('full_name') is-invalid @enderror">
                                @error('full_name') <div class="invalid-feedback">{{ $message }}</div> @enderror
                            </div>
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Alamat Email</label>
                                <input type="email" name="email" value="{{ old('email') }}" class="form-control form-control-sm @error('email') is-invalid @enderror">
                                @error('email') <div class="invalid-feedback">{{ $message }}</div> @enderror
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Nomor Telepon / WA</label>
                                <input type="text" name="phone" value="{{ old('phone') }}" class="form-control form-control-sm @error('phone') is-invalid @enderror">
                                @error('phone') <div class="invalid-feedback">{{ $message }}</div> @enderror
                            </div>
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Subjek / Pilihan Hotel</label>
                                <select name="subject" class="form-select form-select-sm">
                                    <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                                    @foreach($hotels as $h)
                                        <option value="{{ $h->name }}" {{ str_contains($selectedSubject, $h->name) ? 'selected' : '' }}>{{ $h->name }}</option>
                                    @endforeach
                                </select>
                            </div>
                        </div>

                        <div class="mb-4">
                            <label class="form-label small fw-semibold text-uppercase">Pesan / Detail Acara</label>
                            <textarea name="message" rows="4" class="form-control form-control-sm @error('message') is-invalid @enderror">{{ old('message') }}</textarea>
                            @error('message') <div class="invalid-feedback">{{ $message }}</div> @enderror
                        </div>

                        <button type="submit" class="btn btn-parador w-100 py-2">Kirim Pesan</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
