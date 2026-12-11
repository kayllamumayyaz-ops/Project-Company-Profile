@extends('layouts.app')

@section('content')
<section class="hero-banner py-5 text-center">
    <img src="{{ asset('images/pkg-grand-ballroom.jpg') }}" alt="Galeri" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">Dokumentasi Visual</p>
        <h1 class="h2 heading-serif mb-0">Galeri Properti &amp; Acara</h1>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex flex-wrap gap-2 mb-4">
            <a href="{{ route('gallery') }}" class="btn btn-sm {{ !request()->filled('category') || request('category') === 'Semua' ? 'btn-dark' : 'btn-outline-dark' }}">Semua</a>
            @foreach($categories as $cat)
                <a href="{{ route('gallery', ['category' => $cat]) }}" class="btn btn-sm {{ request('category') === $cat ? 'btn-dark' : 'btn-outline-dark' }}">{{ $cat }}</a>
            @endforeach
        </div>

        <div class="row g-4">
            @forelse($items as $item)
            <div class="col-sm-6 col-lg-3">
                <div class="card-parador h-100">
                    <img src="{{ asset($item->image) }}" alt="{{ $item->title }}" class="w-100" style="height: 185px; object-fit: cover;">
                    <div class="p-3">
                        <p class="small text-secondary mb-1">{{ $item->category }}</p>
                        <h2 class="h6 fw-bold mb-1">{{ $item->title }}</h2>
                        <p class="small text-secondary mb-0">{{ $item->caption }}</p>
                    </div>
                </div>
            </div>
            @empty
            <div class="col-12">
                <div class="border rounded p-5 text-center text-secondary small">Belum ada dokumentasi galeri untuk kategori ini.</div>
            </div>
            @endforelse
        </div>
    </div>
</section>
@endsection
