<?php $__env->startSection('content'); ?>
<section class="hero-banner py-5" style="min-height: 440px; display: flex; align-items: center;">
    <img src="<?php echo e(asset($profile->hero_image)); ?>" alt="<?php echo e($profile->company_name); ?>" class="hero-bg">
    <div class="hero-overlay"></div>
    <div class="container hero-content text-center py-5">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-3" style="letter-spacing: 0.2em;">
            <?php echo e($profile->hero_tagline); ?>

        </p>
        <h1 class="display-5 heading-serif text-white mb-3"><?php echo e($profile->hero_title); ?></h1>
        <p class="lead fs-6 text-light mx-auto mb-4" style="max-width: 680px;">
            <?php echo e($profile->hero_description); ?>

        </p>
        <div class="d-flex flex-wrap justify-content-center gap-3">
            <a href="<?php echo e(route('meeting-events')); ?>" class="btn btn-light btn-sm px-4 py-2 fw-semibold text-uppercase">Jelajahi Rapat &amp; Acara</a>
            <a href="<?php echo e(route('about')); ?>" class="btn btn-outline-light btn-sm px-4 py-2 fw-semibold text-uppercase">Tentang Kami</a>
        </div>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-3">
        <div class="text-center mb-5">
            <p class="text-uppercase small fw-semibold text-secondary mb-1" style="letter-spacing: 0.15em;">Mengapa Memilih Kami</p>
            <h2 class="h2 heading-serif">Standar Pelayanan Terbaik</h2>
        </div>

        <div class="row g-4 mb-5">
            <div class="col-md-4">
                <div class="card-parador p-4 h-100 text-center">
                    <h3 class="h6 fw-bold text-uppercase mb-2">Lokasi Strategis</h3>
                    <p class="small text-secondary mb-0">Terletak di pusat bisnis, area komersial, dan destinasi wisata populer di Indonesia.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card-parador p-4 h-100 text-center">
                    <h3 class="h6 fw-bold text-uppercase mb-2">MICE &amp; Acara Profesional</h3>
                    <p class="small text-secondary mb-0">Ballroom luas berkapasitas ratusan tamu dengan peralatan audio-visual berkelas.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card-parador p-4 h-100 text-center">
                    <h3 class="h6 fw-bold text-uppercase mb-2">Cita Rasa Kuliner</h3>
                    <p class="small text-secondary mb-0">Sajian hidangan internasional dan lokal pilihan dari chef ternama.</p>
                </div>
            </div>
        </div>

        <div class="row g-4 pt-4 border-top text-center">
            <div class="col-6 col-md-3">
                <p class="h2 fw-bold mb-1"><?php echo e($profile->stat_hotels); ?></p>
                <p class="small text-secondary text-uppercase mb-0">Properti Hotel</p>
            </div>
            <div class="col-6 col-md-3">
                <p class="h2 fw-bold mb-1"><?php echo e($profile->stat_meeting_rooms); ?></p>
                <p class="small text-secondary text-uppercase mb-0">Ruang Rapat &amp; Venue</p>
            </div>
            <div class="col-6 col-md-3">
                <p class="h2 fw-bold mb-1"><?php echo e($profile->stat_max_pax); ?></p>
                <p class="small text-secondary text-uppercase mb-0">Kapasitas Pax Maksimal</p>
            </div>
            <div class="col-6 col-md-3">
                <p class="h2 fw-bold mb-1"><?php echo e($profile->stat_guests); ?></p>
                <p class="small text-secondary text-uppercase mb-0">Tamu Puas</p>
            </div>
        </div>
    </div>
</section>

<section class="py-5 bg-light border-top border-bottom">
    <div class="container py-2">
        <div class="d-flex justify-content-between align-items-end mb-4">
            <div>
                <p class="text-uppercase small text-secondary fw-semibold mb-1">Portofolio Properti</p>
                <h2 class="h3 heading-serif mb-0">Unit Hotel Unggulan</h2>
            </div>
            <a href="<?php echo e(route('meeting-events')); ?>" class="small fw-semibold text-dark text-decoration-underline">Lihat Semua Unit</a>
        </div>

        <div class="row g-4">
            <?php $__currentLoopData = $hotels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $hotel): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
            <div class="col-md-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="<?php echo e(asset($hotel->image)); ?>" alt="<?php echo e($hotel->name); ?>" class="w-100" style="height: 200px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-1"><?php echo e($hotel->brand); ?> &middot; <?php echo e($hotel->city); ?></p>
                        <h3 class="h6 fw-bold text-uppercase mb-2"><?php echo e($hotel->name); ?></h3>
                        <p class="small text-secondary flex-grow-1 mb-3"><?php echo e($hotel->short_description); ?></p>
                        <a href="<?php echo e(route('hotel.detail', $hotel->slug)); ?>" class="btn btn-outline-dark btn-sm text-uppercase fw-semibold w-100">Lebih Lengkap</a>
                    </div>
                </div>
            </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex justify-content-between align-items-end mb-4">
            <div>
                <p class="text-uppercase small text-secondary fw-semibold mb-1">Kabar &amp; Dokumentasi</p>
                <h2 class="h3 heading-serif mb-0">Artikel &amp; Berita Terbaru</h2>
            </div>
            <div class="d-flex gap-3 small fw-semibold">
                <a href="<?php echo e(route('articles')); ?>" class="text-dark text-decoration-underline">Semua Artikel</a>
                <a href="<?php echo e(route('gallery')); ?>" class="text-dark text-decoration-underline">Galeri (<?php echo e($galleryCount); ?>)</a>
            </div>
        </div>

        <div class="row g-4">
            <?php $__currentLoopData = $articles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $article): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
            <div class="col-md-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="<?php echo e(asset($article->image)); ?>" alt="<?php echo e($article->title); ?>" class="w-100" style="height: 190px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-2"><?php echo e($article->category); ?> &middot; <?php echo e($article->published_at); ?></p>
                        <h3 class="h6 fw-bold mb-2"><?php echo e($article->title); ?></h3>
                        <p class="small text-secondary flex-grow-1 mb-3"><?php echo e($article->summary); ?></p>
                        <a href="<?php echo e(route('article.detail', $article->slug)); ?>" class="small fw-semibold text-dark text-uppercase text-decoration-underline">Baca Selengkapnya</a>
                    </div>
                </div>
            </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>
    </div>
</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/home.blade.php ENDPATH**/ ?>