@extends('layouts.admin')
@section('page_title', 'Pesan Masuk')

@section('content')
<div class="d-grid gap-3">
    @forelse($messages as $msg)
    <div class="card border shadow-none p-3">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
            <div>
                <p class="small text-secondary mb-1">
                    {{ $msg->full_name }} &middot; {{ $msg->email }} &middot; {{ $msg->phone }}
                    <span class="badge ms-1 {{ $msg->status === 'replied' ? 'text-bg-success' : 'text-bg-secondary' }}">{{ strtoupper($msg->status) }}</span>
                </p>
                <h3 class="h6 fw-bold mb-1">{{ $msg->subject }}</h3>
                <p class="small text-dark mb-0">{{ $msg->message }}</p>
            </div>
            <div class="d-flex gap-2">
                <form action="{{ route('admin.messages.status', $msg) }}" method="POST">
                    @csrf
                    @method('PATCH')
                    <input type="hidden" name="status" value="replied">
                    <button type="submit" class="btn btn-dark btn-sm">Tandai Dibalas</button>
                </form>
                <form action="{{ route('admin.messages.destroy', $msg) }}" method="POST" onsubmit="return confirm('Hapus pesan ini?')">
                    @csrf
                    @method('DELETE')
                    <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                </form>
            </div>
        </div>
    </div>
    @empty
    <div class="card border shadow-none p-5 text-center text-secondary small">
        Belum ada pesan masuk.
    </div>
    @endforelse
</div>
@endsection
