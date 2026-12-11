@extends('layouts.app')

@section('content')
<article class="py-5 bg-white">
    <div class="container" style="max-width: 780px;">
        <a href="{{ route('articles') }}" class="small text-secondary text-decoration-none d-inline-block mb-4">&larr; Kembali ke Artikel &amp; Berita</a>
        <p class="small text-secondary mb-2">{{ $article->category }} &middot; {{ $article->published_at }} &middot; {{ $article->author }}</p>
        <h1 class="h2 heading-serif mb-4">{{ $article->title }}</h1>
        <img src="{{ asset($article->image) }}" alt="{{ $article->title }}" class="w-100 rounded border mb-4" style="max-height: 360px; object-fit: cover;">
        <p class="fw-medium text-dark pb-4 mb-4 border-bottom">{{ $article->summary }}</p>
        <div class="text-secondary lh-lg" style="white-space: pre-line;">{{ $article->content }}</div>
    </div>
</article>
@endsection
