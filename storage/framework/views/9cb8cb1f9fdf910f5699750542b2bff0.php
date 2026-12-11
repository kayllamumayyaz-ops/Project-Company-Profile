<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $__env->yieldContent('title', 'Admin Panel - Parador Hotels'); ?></title>

    <?php if(file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot'))): ?>
        <?php echo app('Illuminate\Foundation\Vite')(['resources/css/app.css', 'resources/js/app.js']); ?>
    <?php else: ?>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <?php endif; ?>

    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f8fafc;
            color: #0f172a;
            margin: 0;
            min-height: 100vh;
        }
        .admin-shell {
            display: flex;
            min-height: 100vh;
        }
        .admin-sidebar {
            width: 250px;
            background-color: #16181c;
            color: #e2e8f0;
            flex-shrink: 0;
            display: flex;
            flex-direction: column;
        }
        .admin-sidebar .nav-link {
            color: #cbd5e1;
            font-size: 0.875rem;
            border-radius: 0.375rem;
            padding: 0.55rem 0.85rem;
        }
        .admin-sidebar .nav-link:hover {
            background-color: rgba(255, 255, 255, 0.08);
            color: #ffffff;
        }
        .admin-sidebar .nav-link.active {
            background-color: #ffffff;
            color: #16181c;
            font-weight: 600;
        }
        .btn-parador {
            background-color: #16181c;
            color: #ffffff;
            border: 1px solid #16181c;
            font-size: 0.78rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.03em;
        }
        .btn-parador:hover {
            background-color: #272b33;
            color: #ffffff;
        }
        @media (max-width: 991.98px) {
            .admin-sidebar {
                display: none;
            }
        }
    </style>
</head>
<body>
    <div class="admin-shell">
        <aside class="admin-sidebar">
            <div class="px-3 py-3 border-bottom border-secondary border-opacity-25">
                <p class="fw-bold text-uppercase text-white mb-0 small" style="letter-spacing: 0.08em;">Parador Admin</p>
                <p class="text-secondary mb-0" style="font-size: 0.72rem;">Panel Administrasi</p>
            </div>

            <nav class="nav flex-column p-3 gap-1 flex-grow-1">
                <a href="<?php echo e(route('admin.dashboard')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.dashboard') ? 'active' : ''); ?>">Dashboard</a>
                <a href="<?php echo e(route('admin.profile.edit')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.profile.*') ? 'active' : ''); ?>">Profil Perusahaan</a>
                <a href="<?php echo e(route('admin.hotels.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.hotels.*') ? 'active' : ''); ?>">Unit Hotel</a>
                <a href="<?php echo e(route('admin.services.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.services.*') ? 'active' : ''); ?>">Produk &amp; Layanan</a>
                <a href="<?php echo e(route('admin.articles.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.articles.*') ? 'active' : ''); ?>">Artikel &amp; Berita</a>
                <a href="<?php echo e(route('admin.gallery.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.gallery.*') ? 'active' : ''); ?>">Galeri Foto</a>
                <a href="<?php echo e(route('admin.messages.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.messages.*') ? 'active' : ''); ?>">Pesan Masuk</a>
                <a href="<?php echo e(route('admin.reports.index')); ?>" class="nav-link <?php echo e(request()->routeIs('admin.reports.*') ? 'active' : ''); ?>">Laporan PDF</a>
            </nav>

            <div class="p-3 border-top border-secondary border-opacity-25 d-grid gap-2 small">
                <a href="<?php echo e(route('home')); ?>" class="btn btn-outline-light btn-sm text-start">Lihat Website Publik</a>
                <form action="<?php echo e(route('logout')); ?>" method="POST">
                    <?php echo csrf_field(); ?>
                    <button type="submit" class="btn btn-outline-danger btn-sm w-100 text-start">Logout</button>
                </form>
            </div>
        </aside>

        <div class="flex-grow-1 d-flex flex-column min-w-0">
            <header class="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-3">
                    <button class="btn btn-outline-dark btn-sm d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileSidebar">
                        Menu
                    </button>
                    <div>
                        <p class="small text-secondary mb-0" style="font-size: 0.75rem;">Administrator / <?php echo $__env->yieldContent('page_title', 'Dashboard'); ?></p>
                        <h1 class="h5 fw-bold mb-0"><?php echo $__env->yieldContent('page_title', 'Dashboard'); ?></h1>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-3">
                    <div class="text-end d-none d-sm-block" style="font-size: 0.8rem;">
                        <p class="fw-semibold mb-0"><?php echo e(session('admin_name')); ?></p>
                        <p class="text-secondary mb-0"><?php echo e(session('admin_email')); ?></p>
                    </div>
                    <form action="<?php echo e(route('logout')); ?>" method="POST">
                        <?php echo csrf_field(); ?>
                        <button type="submit" class="btn btn-outline-secondary btn-sm fw-semibold">Logout</button>
                    </form>
                </div>
            </header>

            <main class="p-4 container-fluid" style="max-width: 1280px;">
                <?php if(session('success')): ?>
                    <div class="alert alert-success alert-dismissible fade show small" role="alert">
                        <?php echo e(session('success')); ?>

                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                <?php endif; ?>

                <?php echo $__env->yieldContent('content'); ?>
            </main>
        </div>
    </div>

    <div class="offcanvas offcanvas-start bg-dark text-white" tabindex="-1" id="mobileSidebar">
        <div class="offcanvas-header border-bottom border-secondary border-opacity-25">
            <h5 class="offcanvas-title fw-bold text-uppercase small">Parador Admin</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column gap-1">
            <a href="<?php echo e(route('admin.dashboard')); ?>" class="nav-link text-white py-2">Dashboard</a>
            <a href="<?php echo e(route('admin.profile.edit')); ?>" class="nav-link text-white py-2">Profil Perusahaan</a>
            <a href="<?php echo e(route('admin.hotels.index')); ?>" class="nav-link text-white py-2">Unit Hotel</a>
            <a href="<?php echo e(route('admin.services.index')); ?>" class="nav-link text-white py-2">Produk &amp; Layanan</a>
            <a href="<?php echo e(route('admin.articles.index')); ?>" class="nav-link text-white py-2">Artikel &amp; Berita</a>
            <a href="<?php echo e(route('admin.gallery.index')); ?>" class="nav-link text-white py-2">Galeri Foto</a>
            <a href="<?php echo e(route('admin.messages.index')); ?>" class="nav-link text-white py-2">Pesan Masuk</a>
            <a href="<?php echo e(route('admin.reports.index')); ?>" class="nav-link text-white py-2">Laporan PDF</a>
            <hr class="border-secondary">
            <a href="<?php echo e(route('home')); ?>" class="btn btn-outline-light btn-sm mb-2">Lihat Website Publik</a>
            <form action="<?php echo e(route('logout')); ?>" method="POST">
                <?php echo csrf_field(); ?>
                <button type="submit" class="btn btn-danger btn-sm w-100">Logout</button>
            </form>
        </div>
    </div>

    <?php if(!file_exists(public_path('build/manifest.json')) && !file_exists(public_path('hot'))): ?>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <?php endif; ?>
</body>
</html>
<?php /**PATH C:\laragon\www\project-company-profile\resources\views/layouts/admin.blade.php ENDPATH**/ ?>