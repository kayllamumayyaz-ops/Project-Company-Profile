@extends('layouts.app')

@section('content')
<section class="hero-banner py-5 text-center">
    <img src="{{ asset('images/parador-aerial.jpeg') }}" alt="Artikel" class="hero-bg" style="opacity: 0.3;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">Berita &amp; Wawasan</p>
        <h1 class="h2 heading-serif mb-0">Artikel &amp; Berita Perusahaan</h1>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div class="d-flex flex-wrap gap-2">
                <a href="{{ route('articles') }}" class="btn btn-sm {{ !request()->filled('category') || request('category') === 'Semua' ? 'btn-dark' : 'btn-outline-dark' }}">Semua</a>
                @foreach($categories as $cat)
                    <a href="{{ route('articles', ['category' => $cat, 'q' => request('q')]) }}" class="btn btn-sm {{ request('category') === $cat ? 'btn-dark' : 'btn-outline-dark' }}">{{ $cat }}</a>
                @endforeach
            </div>

            <form method="GET" action="{{ route('articles') }}" class="d-flex gap-2">
                @if(request()->filled('category'))
                    <input type="hidden" name="category" value="{{ request('category') }}">
                @endif
                <input type="text" name="q" value="{{ request('q') }}" class="form-control form-control-sm" style="width: 220px;" placeholder="Cari artikel...">
                <button type="submit" class="btn btn-parador btn-sm px-3">Cari</button>
            </form>
        </div>

        <div class="row g-4">
            @forelse($articles as $article)
            <div class="col-md-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="{{ asset($article->image) }}" alt="{{ $article->title }}" class="w-100" style="height: 200px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-2">{{ $article->category }} &middot; {{ $article->published_at }}</p>
                        <h2 class="h6 fw-bold mb-2">{{ $article->title }}</h2>
                        <p class="small text-secondary flex-grow-1 mb-3">{{ $article->summary }}</p>
                        <a href="{{ route('article.detail', $article->slug) }}" class="small fw-semibold text-dark text-uppercase text-decoration-underline">Baca Artikel</a>
                    </div>
                </div>
            </div>
            @empty
            <div class="col-12">
                <div class="border rounded p-5 text-center text-secondary small">Belum ada artikel yang cocok.</div>
            </div>
            @endforelse
        </div>
    </div>
</section>
@endsection
