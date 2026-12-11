<?php $__env->startSection('content'); ?>
<section class="hero-banner py-5 text-center">
    <img src="<?php echo e(asset($hotel->image ?: 'images/ballroom-cover.jpg')); ?>" alt="<?php echo e($hotel->name); ?>" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;"><?php echo e($hotel->brand); ?> &middot; MICE Venue</p>
        <h1 class="h2 heading-serif mb-2"><?php echo e($hotel->name); ?></h1>
        <p class="small text-light opacity-75 mb-0"><?php echo e($hotel->city); ?> &middot; <?php echo e($hotel->address); ?></p>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 pb-3 border-bottom">
            <a href="<?php echo e(route('meeting-events')); ?>" class="small text-secondary text-decoration-none">&larr; Kembali ke Daftar Destinasi Hotel</a>
            <span class="small text-secondary">Telepon: <strong class="text-dark"><?php echo e($hotel->phone); ?></strong></span>
        </div>

        <?php if($hotel->description): ?>
        <div class="mb-4">
            <h2 class="h6 fw-bold text-uppercase mb-2">Tentang Properti</h2>
            <p class="small text-secondary mb-0" style="line-height: 1.7;"><?php echo e($hotel->description); ?></p>
        </div>
        <?php endif; ?>

        <h2 class="h5 fw-bold text-uppercase mb-4">Paket Rapat &amp; Ruang Acara</h2>

        <div class="row g-4">
            <?php $__empty_1 = true; $__currentLoopData = $hotel->services; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $pkg): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
            <div class="col-md-6 col-lg-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="<?php echo e(asset($pkg->image)); ?>" alt="<?php echo e($pkg->title); ?>" class="w-100" style="height: 195px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-1"><?php echo e($pkg->category); ?> &middot; Maks <?php echo e($pkg->capacity_pax); ?> pax</p>
                        <h3 class="h6 fw-bold text-uppercase mb-2"><?php echo e($pkg->title); ?></h3>
                        <p class="small text-secondary flex-grow-1 mb-3"><?php echo e($pkg->summary); ?></p>
                        <p class="small fw-semibold mb-3">Mulai Rp <?php echo e(number_format($pkg->price_start, 0, ',', '.')); ?></p>
                        <div class="d-flex gap-2">
                            <button type="button" class="btn btn-outline-dark btn-sm fw-semibold text-uppercase flex-grow-1" data-bs-toggle="modal" data-bs-target="#serviceModal<?php echo e($pkg->id); ?>">
                                Lihat Detail
                            </button>
                            <a href="<?php echo e(route('contact', ['subject' => $hotel->name . ' - ' . $pkg->title])); ?>" class="btn btn-parador btn-sm flex-grow-1">
                                Penawaran
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal fade" id="serviceModal<?php echo e($pkg->id); ?>" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header bg-dark text-white">
                            <div>
                                <p class="small text-secondary mb-0 text-uppercase"><?php echo e($pkg->category); ?></p>
                                <h5 class="modal-title fw-bold"><?php echo e($pkg->title); ?></h5>
                            </div>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4">
                            <img src="<?php echo e(asset($pkg->image)); ?>" alt="<?php echo e($pkg->title); ?>" class="w-100 rounded mb-3" style="height: 240px; object-fit: cover;">
                            <div class="row g-3 mb-3 small">
                                <div class="col-sm-6">
                                    <div class="border rounded p-3 bg-light">
                                        <span class="text-secondary d-block">Kapasitas Maksimal</span>
                                        <strong class="text-dark"><?php echo e($pkg->capacity_pax); ?> Orang (Pax)</strong>
                                    </div>
                                </div>
                                <div class="col-sm-6">
                                    <div class="border rounded p-3 bg-light">
                                        <span class="text-secondary d-block">Harga Mulai</span>
                                        <strong class="text-dark">Rp <?php echo e(number_format($pkg->price_start, 0, ',', '.')); ?></strong>
                                    </div>
                                </div>
                            </div>
                            <h6 class="fw-bold text-uppercase small mb-2">Deskripsi Layanan</h6>
                            <p class="small text-secondary mb-3" style="line-height: 1.7;"><?php echo e($pkg->description); ?></p>

                            <?php if($pkg->facilities): ?>
                            <h6 class="fw-bold text-uppercase small mb-2">Fasilitas Termasuk</h6>
                            <ul class="small text-secondary ps-3 mb-0">
                                <?php $__currentLoopData = preg_split('/\r\n|\r|\n/', $pkg->facilities); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $facility): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                                    <?php if(trim($facility) !== ''): ?>
                                        <li class="mb-1"><?php echo e(trim($facility)); ?></li>
                                    <?php endif; ?>
                                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
                            </ul>
                            <?php endif; ?>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">Tutup</button>
                            <a href="<?php echo e(route('contact', ['subject' => $hotel->name . ' - ' . $pkg->title])); ?>" class="btn btn-parador btn-sm px-4">Ajukan Penawaran</a>
                        </div>
                    </div>
                </div>
            </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
            <div class="col-12">
                <div class="border rounded p-5 text-center text-secondary small">
                    Belum ada paket layanan terdaftar untuk hotel ini.
                </div>
            </div>
            <?php endif; ?>
        </div>
    </div>
</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/meeting_events/hotel_detail.blade.php ENDPATH**/ ?>