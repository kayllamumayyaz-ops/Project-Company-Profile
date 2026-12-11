@extends('layouts.admin')
@section('page_title', 'Artikel & Berita')

@section('content')
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Artikel &amp; Berita</h2>
    <a href="{{ route('admin.articles.create') }}" class="btn btn-parador btn-sm px-3">+ Tambah Artikel</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Sampul</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Tanggal</th>
                    <th>Status</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                @forelse($articles as $art)
                <tr>
                    <td class="ps-3">
                        <img src="{{ asset($art->image) }}" alt="{{ $art->title }}" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold">{{ $art->title }}</td>
                    <td>{{ $art->category }}</td>
                    <td>{{ $art->published_at }}</td>
                    <td>
                        <span class="badge {{ $art->status === 'published' ? 'text-bg-success' : 'text-bg-secondary' }}">
                            {{ $art->status === 'published' ? 'Terbit' : 'Draft' }}
                        </span>
                    </td>
                    <td class="text-end pe-3">
                        <a href="{{ route('admin.articles.edit', $art) }}" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="{{ route('admin.articles.destroy', $art) }}" method="POST" class="d-inline" onsubmit="return confirm('Hapus artikel ini?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                @empty
                <tr>
                    <td colspan="6" class="text-center text-secondary py-4">Belum ada data artikel.</td>
                </tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
