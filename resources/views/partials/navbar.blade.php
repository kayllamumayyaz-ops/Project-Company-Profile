<nav class="navbar navbar-expand-lg navbar-dark navbar-parador sticky-top py-2">
    <div class="container">
        <a class="navbar-brand text-uppercase" href="{{ route('home') }}">
            {{ $profile->brand_mark ?? 'PARADOR HOTELS' }}
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav mx-auto gap-lg-3">
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('home') ? 'active fw-semibold' : '' }}" href="{{ route('home') }}">Home</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('about') ? 'active fw-semibold' : '' }}" href="{{ route('about') }}">About Us</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('meeting-events', 'hotel.detail') ? 'active fw-semibold' : '' }}" href="{{ route('meeting-events') }}">Rapat &amp; Acara</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('articles', 'article.detail') ? 'active fw-semibold' : '' }}" href="{{ route('articles') }}">Artikel</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('gallery') ? 'active fw-semibold' : '' }}" href="{{ route('gallery') }}">Galeri</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link {{ request()->routeIs('contact') ? 'active fw-semibold' : '' }}" href="{{ route('contact') }}">Contact Us</a>
                </li>
            </ul>

            <div class="d-flex mt-2 mt-lg-0">
                @if(session()->has('admin_id'))
                    <a href="{{ route('admin.dashboard') }}" class="btn btn-light btn-sm fw-semibold px-3">Dashboard Admin</a>
                @else
                    <a href="{{ route('login') }}" class="btn btn-light btn-sm fw-semibold px-3">Login Admin</a>
                @endif
            </div>
        </div>
    </div>
</nav>
