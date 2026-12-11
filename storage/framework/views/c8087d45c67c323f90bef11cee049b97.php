<?php $__env->startSection('content'); ?>
<section class="hero-banner py-5 text-center">
    <img src="<?php echo e(asset($profile->hero_image)); ?>" alt="Tentang Parador" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2">Corporate Profile</p>
        <h1 class="h2 heading-serif mb-2">Tentang <?php echo e($profile->company_name); ?></h1>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-3">
        <div class="row g-5 align-items-center">
            <div class="col-md-6">
                <div class="position-relative card-parador">
                    <img src="<?php echo e(asset($profile->about_image)); ?>" alt="<?php echo e($profile->about_title); ?>" class="w-100" style="height: 320px; object-fit: cover;">
                    <div class="position-absolute bottom-0 start-0 m-3 px-3 py-2 rounded text-white" style="background-color: #16181c;">
                        <p class="fw-bold mb-0"><?php echo e($profile->about_experience_years); ?></p>
                        <p class="small text-light opacity-75 mb-0" style="font-size: 0.72rem;">Pengalaman Hospitality di Indonesia</p>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <p class="text-uppercase small fw-semibold text-secondary mb-2">Sejarah &amp; Komitmen</p>
                <h2 class="h3 heading-serif mb-3"><?php echo e($profile->about_title); ?></h2>
                <p class="text-secondary lh-lg" style="white-space: pre-line;"><?php echo e($profile->about_description); ?></p>
            </div>
        </div>
    </div>
</section>

<section class="py-5 bg-light border-top border-bottom">
    <div class="container py-2">
        <div class="row g-4">
            <div class="col-md-6">
                <div class="card-parador p-4 h-100">
                    <h3 class="h6 fw-bold text-uppercase mb-3">Visi Perusahaan</h3>
                    <p class="small text-secondary mb-0 lh-lg"><?php echo e($profile->vision); ?></p>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card-parador p-4 h-100">
                    <h3 class="h6 fw-bold text-uppercase mb-3">Misi Perusahaan</h3>
                    <div class="small text-secondary lh-lg" style="white-space: pre-line;"><?php echo e($profile->mission); ?></div>
                </div>
            </div>
        </div>
    </div>
</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/about.blade.php ENDPATH**/ ?>