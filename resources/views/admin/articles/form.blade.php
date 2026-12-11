@extends('layouts.admin')
@section('page_title', $article->exists ? 'Edit Artikel' : 'Tambah Artikel')

@section('content')
<div class="card border shadow-none p-4" style="max-width: 720px;">
    <form action="{{ $article->exists ? route('admin.articles.update', $article) : route('admin.articles.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        @if($article->exists) @method('PUT') @endif

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Judul Artikel</label>
            <input type="text" name="title" value="{{ old('title', $article->title) }}" class="form-control form-control-sm @error('title') is-invalid @enderror">
            @error('title') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="row g-3 mb-3">
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Kategori</label>
                <input type="text" name="category" value="{{ old('category', $article->category ?? 'Berita Perusahaan') }}" class="form-control form-control-sm">
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Penulis</label>
                <input type="text" name="author" value="{{ old('author', $article->author ?? 'Tim Komunikasi Parador') }}" class="form-control form-control-sm">
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Tanggal</label>
                <input type="date" name="published_at" value="{{ old('published_at', $article->published_at ?? date('Y-m-d')) }}" class="form-control form-control-sm">
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Status</label>
            <select name="status" class="form-select form-select-sm">
                <option value="published" {{ old('status', $article->status) === 'published' ? 'selected' : '' }}>Terbit</option>
                <option value="draft" {{ old('status', $article->status) === 'draft' ? 'selected' : '' }}>Draft</option>
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Ringkasan</label>
            <textarea name="summary" rows="2" class="form-control form-control-sm @error('summary') is-invalid @enderror">{{ old('summary', $article->summary) }}</textarea>
            @error('summary') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Isi Artikel</label>
            <textarea name="content" rows="5" class="form-control form-control-sm @error('content') is-invalid @enderror">{{ old('content', $article->content) }}</textarea>
            @error('content') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="mb-4">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Sampul</label>
            @if($article->image)
                <div class="mb-2">
                    <img src="{{ asset($article->image) }}" alt="{{ $article->title }}" class="rounded border" style="height: 85px; object-fit: cover;">
                </div>
            @endif
            <input type="file" name="image_file" accept="image/*" class="form-control form-control-sm @error('image_file') is-invalid @enderror">
            <input type="hidden" name="image" value="{{ old('image', $article->image ?: '/images/parador-aerial.jpeg') }}">
            @error('image_file') <div class="invalid-feedback">{{ $message }}</div> @enderror
        </div>

        <div class="d-flex gap-2">
            <button type="submit" class="btn btn-parador btn-sm px-4">Simpan</button>
            <a href="{{ route('admin.articles.index') }}" class="btn btn-outline-secondary btn-sm px-3">Batal</a>
        </div>
    </form>
</div>
@endsection
