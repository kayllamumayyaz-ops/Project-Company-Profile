@extends('layouts.admin')
@section('page_title', 'Dashboard Admin')

@section('content')
<div class="row g-3 mb-4">
    <div class="col-6 col-md-4 col-xl">
        <a href="{{ route('admin.hotels.index') }}" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Unit Hotel</p>
                <p class="h3 fw-bold mb-1">{{ $stats['hotels'] }}</p>
                <p class="small text-secondary mb-0">Properti aktif</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-4 col-xl">
        <a href="{{ route('admin.services.index') }}" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Produk &amp; Layanan</p>
                <p class="h3 fw-bold mb-1">{{ $stats['services'] }}</p>
                <p class="small text-secondary mb-0">Paket MICE &amp; Venue</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-4 col-xl">
        <a href="{{ route('admin.articles.index') }}" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Artikel &amp; Berita</p>
                <p class="h3 fw-bold mb-1">{{ $stats['articles'] }}</p>
                <p class="small text-secondary mb-0">{{ $stats['published_articles'] }} diterbitkan</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-6 col-xl">
        <a href="{{ route('admin.gallery.index') }}" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Galeri Foto</p>
                <p class="h3 fw-bold mb-1">{{ $stats['gallery'] }}</p>
                <p class="small text-secondary mb-0">Dokumentasi visual</p>
            </div>
        </a>
    </div>
    <div class="col-12 col-md-6 col-xl">
        <a href="{{ route('admin.messages.index') }}" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Pesan Masuk</p>
                <p class="h3 fw-bold mb-1">{{ $stats['messages'] }}</p>
                <p class="small text-secondary mb-0">{{ $stats['unread_messages'] }} belum dibaca</p>
            </div>
        </a>
    </div>
</div>

<div class="card border shadow-none mb-4">
    <div class="card-body">
        <h2 class="h6 fw-bold mb-3">Menu Pengelolaan Sistem</h2>
        <div class="d-flex flex-wrap gap-2">
            <a href="{{ route('admin.profile.edit') }}" class="btn btn-outline-dark btn-sm fw-semibold">Profil Perusahaan</a>
            <a href="{{ route('admin.hotels.index') }}" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Unit Hotel</a>
            <a href="{{ route('admin.services.index') }}" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Produk &amp; Layanan</a>
            <a href="{{ route('admin.articles.index') }}" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Artikel &amp; Berita</a>
            <a href="{{ route('admin.gallery.index') }}" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Galeri</a>
            <a href="{{ route('admin.reports.index') }}" class="btn btn-parador btn-sm px-3">Laporan PDF</a>
        </div>
    </div>
</div>

<div class="row g-4">
    <div class="col-lg-6">
        <div class="card border shadow-none h-100">
            <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
                <h2 class="h6 fw-bold mb-0">Artikel Terbaru</h2>
                <a href="{{ route('admin.articles.index') }}" class="small text-dark text-decoration-underline">Kelola</a>
            </div>
            <div class="table-responsive">
                <table class="table table-sm table-hover mb-0 small align-middle">
                    <thead class="table-light">
                        <tr>
                            <th class="ps-3">Judul</th>
                            <th>Kategori</th>
                            <th class="pe-3">Tanggal</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($recentArticles as $article)
                        <tr>
                            <td class="ps-3 fw-medium">{{ $article->title }}</td>
                            <td class="text-secondary">{{ $article->category }}</td>
                            <td class="pe-3 text-secondary">{{ $article->published_at }}</td>
                        </tr>
                        @empty
                        <tr>
                            <td colspan="3" class="text-center text-secondary py-4">Belum ada artikel.</td>
                        </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <div class="col-lg-6">
        <div class="card border shadow-none h-100">
            <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
                <h2 class="h6 fw-bold mb-0">Pesan Masuk Terbaru</h2>
                <a href="{{ route('admin.messages.index') }}" class="small text-dark text-decoration-underline">Lihat Semua</a>
            </div>
            <div class="table-responsive">
                <table class="table table-sm table-hover mb-0 small align-middle">
                    <thead class="table-light">
                        <tr>
                            <th class="ps-3">Pengirim</th>
                            <th>Subjek</th>
                            <th class="pe-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($recentMessages as $msg)
                        <tr>
                            <td class="ps-3 fw-medium">{{ $msg->full_name }}</td>
                            <td class="text-secondary">{{ $msg->subject }}</td>
                            <td class="pe-3">
                                <span class="badge {{ $msg->status === 'replied' ? 'text-bg-success' : 'text-bg-secondary' }}">
                                    {{ strtoupper($msg->status) }}
                                </span>
                            </td>
                        </tr>
                        @empty
                        <tr>
                            <td colspan="3" class="text-center text-secondary py-4">Belum ada pesan masuk.</td>
                        </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
@endsection
