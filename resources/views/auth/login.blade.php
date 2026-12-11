<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Administrator - Parador Hotels</title>

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    @endif

    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f1f5f9;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
        .login-card {
            width: 100%;
            max-width: 420px;
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 0.5rem;
        }
        .btn-parador {
            background-color: #16181c;
            color: #ffffff;
            border: 1px solid #16181c;
            font-weight: 600;
        }
        .btn-parador:hover {
            background-color: #272b33;
            color: #ffffff;
        }
    </style>
</head>
<body>
    <div class="login-card p-4 p-sm-5 shadow-sm">
        <a href="{{ route('home') }}" class="small text-secondary text-decoration-none d-inline-block mb-4">&larr; Kembali ke Website Utama</a>

        <h1 class="h5 fw-bold text-dark mb-1">Login Administrator</h1>
        <p class="small text-secondary mb-4">Parador Hotels &amp; Resorts Management</p>

        @if(session('error'))
            <div class="alert alert-danger small py-2">{{ session('error') }}</div>
        @endif
        @if(session('status'))
            <div class="alert alert-success small py-2">{{ session('status') }}</div>
        @endif

        <form action="{{ route('login.post') }}" method="POST">
            @csrf
            <div class="mb-3">
                <label class="form-label small fw-semibold text-uppercase text-secondary">Email Administrator</label>
                <input type="email" name="email" value="{{ old('email') }}" class="form-control form-control-sm py-2 @error('email') is-invalid @enderror" placeholder="admin@parador-hotels.com">
                @error('email') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>

            <div class="mb-4">
                <label class="form-label small fw-semibold text-uppercase text-secondary">Kata Sandi</label>
                <input type="password" name="password" class="form-control form-control-sm py-2 @error('password') is-invalid @enderror" placeholder="Masukkan kata sandi">
                @error('password') <div class="invalid-feedback">{{ $message }}</div> @enderror
            </div>

            <button type="submit" class="btn btn-parador w-100 py-2">Masuk ke Dashboard</button>
        </form>

        <div class="mt-4 pt-3 border-top small text-secondary">
            <p class="fw-semibold text-dark mb-1">Akun Default:</p>
            <p class="mb-0">Email: admin@parador-hotels.com | Password: admin123</p>
        </div>
    </div>

    @if (!file_exists(public_path('build/manifest.json')) && !file_exists(public_path('hot')))
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    @endif
</body>
</html>
