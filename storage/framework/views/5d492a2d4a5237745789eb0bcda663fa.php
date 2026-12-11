<?php $__env->startSection('page_title', 'Dashboard Admin'); ?>

<?php $__env->startSection('content'); ?>
<div class="row g-3 mb-4">
    <div class="col-6 col-md-4 col-xl">
        <a href="<?php echo e(route('admin.hotels.index')); ?>" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Unit Hotel</p>
                <p class="h3 fw-bold mb-1"><?php echo e($stats['hotels']); ?></p>
                <p class="small text-secondary mb-0">Properti aktif</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-4 col-xl">
        <a href="<?php echo e(route('admin.services.index')); ?>" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Produk &amp; Layanan</p>
                <p class="h3 fw-bold mb-1"><?php echo e($stats['services']); ?></p>
                <p class="small text-secondary mb-0">Paket MICE &amp; Venue</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-4 col-xl">
        <a href="<?php echo e(route('admin.articles.index')); ?>" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Artikel &amp; Berita</p>
                <p class="h3 fw-bold mb-1"><?php echo e($stats['articles']); ?></p>
                <p class="small text-secondary mb-0"><?php echo e($stats['published_articles']); ?> diterbitkan</p>
            </div>
        </a>
    </div>
    <div class="col-6 col-md-6 col-xl">
        <a href="<?php echo e(route('admin.gallery.index')); ?>" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Galeri Foto</p>
                <p class="h3 fw-bold mb-1"><?php echo e($stats['gallery']); ?></p>
                <p class="small text-secondary mb-0">Dokumentasi visual</p>
            </div>
        </a>
    </div>
    <div class="col-12 col-md-6 col-xl">
        <a href="<?php echo e(route('admin.messages.index')); ?>" class="card h-100 text-decoration-none text-dark border shadow-none">
            <div class="card-body">
                <p class="small fw-semibold text-uppercase text-secondary mb-2">Pesan Masuk</p>
                <p class="h3 fw-bold mb-1"><?php echo e($stats['messages']); ?></p>
                <p class="small text-secondary mb-0"><?php echo e($stats['unread_messages']); ?> belum dibaca</p>
            </div>
        </a>
    </div>
</div>

<div class="card border shadow-none mb-4">
    <div class="card-body">
        <h2 class="h6 fw-bold mb-3">Menu Pengelolaan Sistem</h2>
        <div class="d-flex flex-wrap gap-2">
            <a href="<?php echo e(route('admin.profile.edit')); ?>" class="btn btn-outline-dark btn-sm fw-semibold">Profil Perusahaan</a>
            <a href="<?php echo e(route('admin.hotels.index')); ?>" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Unit Hotel</a>
            <a href="<?php echo e(route('admin.services.index')); ?>" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Produk &amp; Layanan</a>
            <a href="<?php echo e(route('admin.articles.index')); ?>" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Artikel &amp; Berita</a>
            <a href="<?php echo e(route('admin.gallery.index')); ?>" class="btn btn-outline-dark btn-sm fw-semibold">Kelola Galeri</a>
            <a href="<?php echo e(route('admin.reports.index')); ?>" class="btn btn-parador btn-sm px-3">Laporan PDF</a>
        </div>
    </div>
</div>

<div class="row g-4">
    <div class="col-lg-6">
        <div class="card border shadow-none h-100">
            <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
                <h2 class="h6 fw-bold mb-0">Artikel Terbaru</h2>
                <a href="<?php echo e(route('admin.articles.index')); ?>" class="small text-dark text-decoration-underline">Kelola</a>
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
                        <?php $__empty_1 = true; $__currentLoopData = $recentArticles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $article): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                        <tr>
                            <td class="ps-3 fw-medium"><?php echo e($article->title); ?></td>
                            <td class="text-secondary"><?php echo e($article->category); ?></td>
                            <td class="pe-3 text-secondary"><?php echo e($article->published_at); ?></td>
                        </tr>
                        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                        <tr>
                            <td colspan="3" class="text-center text-secondary py-4">Belum ada artikel.</td>
                        </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <div class="col-lg-6">
        <div class="card border shadow-none h-100">
            <div class="card-header bg-white d-flex justify-content-between align-items-center py-3">
                <h2 class="h6 fw-bold mb-0">Pesan Masuk Terbaru</h2>
                <a href="<?php echo e(route('admin.messages.index')); ?>" class="small text-dark text-decoration-underline">Lihat Semua</a>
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
                        <?php $__empty_1 = true; $__currentLoopData = $recentMessages; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $msg): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                        <tr>
                            <td class="ps-3 fw-medium"><?php echo e($msg->full_name); ?></td>
                            <td class="text-secondary"><?php echo e($msg->subject); ?></td>
                            <td class="pe-3">
                                <span class="badge <?php echo e($msg->status === 'replied' ? 'text-bg-success' : 'text-bg-secondary'); ?>">
                                    <?php echo e(strtoupper($msg->status)); ?>

                                </span>
                            </td>
                        </tr>
                        <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                        <tr>
                            <td colspan="3" class="text-center text-secondary py-4">Belum ada pesan masuk.</td>
                        </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/dashboard.blade.php ENDPATH**/ ?>