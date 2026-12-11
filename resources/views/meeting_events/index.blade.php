@extends('layouts.app')

@section('content')
<section class="hero-banner py-5 text-center">
    <img src="{{ asset('images/ballroom-cover.jpg') }}" alt="Rapat &amp; Acara" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">MICE &amp; Events Venue</p>
        <h1 class="h2 heading-serif mb-2">Rapat &amp; Acara</h1>
        <p class="small text-light opacity-75 mb-0">Pilihan hotel dan ballroom profesional untuk kebutuhan bisnis maupun perayaan Anda.</p>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div>
                <h2 class="h5 fw-bold text-uppercase mb-1">Daftar Unit Hotel</h2>
                <p class="small text-secondary mb-0">Pilih hotel untuk melihat paket rapat dan venue yang tersedia.</p>
            </div>

            <form method="GET" action="{{ route('meeting-events') }}" class="d-flex flex-wrap gap-2">
                <select name="brand" class="form-select form-select-sm" style="width: auto;" onchange="this.form.submit()">
                    <option value="Semua">Semua Merek</option>
                    @foreach($brands as $brand)
                        <option value="{{ $brand }}" {{ request('brand') === $brand ? 'selected' : '' }}>{{ $brand }}</option>
                    @endforeach
                </select>
                <input type="text" name="q" value="{{ request('q') }}" class="form-control form-control-sm" style="width: 210px;" placeholder="Cari hotel atau kota...">
                <button type="submit" class="btn btn-parador btn-sm px-3">Cari</button>
                @if(request()->filled('brand') || request()->filled('q'))
                    <a href="{{ route('meeting-events') }}" class="btn btn-outline-secondary btn-sm">Reset</a>
                @endif
            </form>
        </div>

        <div class="row g-4">
            @forelse($hotels as $hotel)
            <div class="col-md-6 col-lg-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="{{ asset($hotel->image) }}" alt="{{ $hotel->name }}" class="w-100" style="height: 205px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-1">{{ $hotel->brand }} &middot; {{ $hotel->city }} &middot; {{ $hotel->services_count }} Paket</p>
                        <h3 class="h6 fw-bold text-uppercase mb-2">{{ $hotel->name }}</h3>
                        <p class="small text-secondary flex-grow-1 mb-3">{{ $hotel->short_description }}</p>
                        <a href="{{ route('hotel.detail', $hotel->slug) }}" class="btn btn-outline-dark btn-sm text-uppercase fw-semibold w-100">Lebih Lengkap</a>
                    </div>
                </div>
            </div>
            @empty
            <div class="col-12">
                <div class="border rounded p-5 text-center text-secondary small">
                    Unit hotel tidak ditemukan untuk kata kunci yang dipilih.
                </div>
            </div>
            @endforelse
        </div>
    </div>
</section>
@endsection
