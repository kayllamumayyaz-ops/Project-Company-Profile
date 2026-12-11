<footer class="footer-parador pt-5 pb-4 mt-auto">
    <div class="container">
        <div class="row g-4 pb-4 border-bottom border-secondary border-opacity-25 small">
            <div class="col-md-4">
                <p class="fw-bold text-white text-uppercase mb-2"><?php echo e($profile->company_name ?? 'Parador Hotels & Resorts Management'); ?></p>
                <p class="text-secondary mb-0">Manajemen perhotelan terkemuka di Indonesia yang menghadirkan layanan akomodasi dan MICE berstandar internasional.</p>
            </div>
            <div class="col-md-4">
                <p class="fw-bold text-white text-uppercase mb-2">Tautan Halaman</p>
                <div class="row row-cols-2 g-2">
                    <div class="col"><a href="<?php echo e(route('home')); ?>" class="text-decoration-none text-secondary">Home</a></div>
                    <div class="col"><a href="<?php echo e(route('about')); ?>" class="text-decoration-none text-secondary">About Us</a></div>
                    <div class="col"><a href="<?php echo e(route('meeting-events')); ?>" class="text-decoration-none text-secondary">Rapat &amp; Acara</a></div>
                    <div class="col"><a href="<?php echo e(route('articles')); ?>" class="text-decoration-none text-secondary">Artikel &amp; Berita</a></div>
                    <div class="col"><a href="<?php echo e(route('gallery')); ?>" class="text-decoration-none text-secondary">Galeri Foto</a></div>
                    <div class="col"><a href="<?php echo e(route('contact')); ?>" class="text-decoration-none text-secondary">Contact Us</a></div>
                </div>
            </div>
            <div class="col-md-4">
                <p class="fw-bold text-white text-uppercase mb-2">Kantor Pusat &amp; Portal</p>
                <p class="text-secondary mb-1"><?php echo e($profile->address ?? ''); ?></p>
                <p class="text-secondary mb-2"><?php echo e($profile->email ?? 'info@parador-hotels.com'); ?></p>
                <a href="<?php echo e(route('login')); ?>" class="text-white text-decoration-underline">Portal Administrator</a>
            </div>
        </div>
        <div class="pt-3 text-center small text-secondary">
            &copy; <?php echo e(date('Y')); ?> <?php echo e($profile->company_name ?? 'Parador Hotels & Resorts Management'); ?>. All rights reserved.
        </div>
    </div>
</footer>
<?php /**PATH C:\laragon\www\project-company-profile\resources\views/partials/footer.blade.php ENDPATH**/ ?>