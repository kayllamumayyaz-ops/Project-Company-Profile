<?php $__env->startSection('content'); ?>
<section class="hero-banner py-5 text-center">
    <img src="<?php echo e(asset('images/parador-aerial.jpeg')); ?>" alt="Artikel" class="hero-bg" style="opacity: 0.3;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">Berita &amp; Wawasan</p>
        <h1 class="h2 heading-serif mb-0">Artikel &amp; Berita Perusahaan</h1>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div class="d-flex flex-wrap gap-2">
                <a href="<?php echo e(route('articles')); ?>" class="btn btn-sm <?php echo e(!request()->filled('category') || request('category') === 'Semua' ? 'btn-dark' : 'btn-outline-dark'); ?>">Semua</a>
                <?php $__currentLoopData = $categories; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $cat): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                    <a href="<?php echo e(route('articles', ['category' => $cat, 'q' => request('q')])); ?>" class="btn btn-sm <?php echo e(request('category') === $cat ? 'btn-dark' : 'btn-outline-dark'); ?>"><?php echo e($cat); ?></a>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </div>

            <form method="GET" action="<?php echo e(route('articles')); ?>" class="d-flex gap-2">
                <?php if(request()->filled('category')): ?>
                    <input type="hidden" name="category" value="<?php echo e(request('category')); ?>">
                <?php endif; ?>
                <input type="text" name="q" value="<?php echo e(request('q')); ?>" class="form-control form-control-sm" style="width: 220px;" placeholder="Cari artikel...">
                <button type="submit" class="btn btn-parador btn-sm px-3">Cari</button>
            </form>
        </div>

        <div class="row g-4">
            <?php $__empty_1 = true; $__currentLoopData = $articles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $article): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
            <div class="col-md-4">
                <div class="card-parador h-100 d-flex flex-column">
                    <img src="<?php echo e(asset($article->image)); ?>" alt="<?php echo e($article->title); ?>" class="w-100" style="height: 200px; object-fit: cover;">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <p class="small text-secondary mb-2"><?php echo e($article->category); ?> &middot; <?php echo e($article->published_at); ?></p>
                        <h2 class="h6 fw-bold mb-2"><?php echo e($article->title); ?></h2>
                        <p class="small text-secondary flex-grow-1 mb-3"><?php echo e($article->summary); ?></p>
                        <a href="<?php echo e(route('article.detail', $article->slug)); ?>" class="small fw-semibold text-dark text-uppercase text-decoration-underline">Baca Artikel</a>
                    </div>
                </div>
            </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
            <div class="col-12">
                <div class="border rounded p-5 text-center text-secondary small">Belum ada artikel yang cocok.</div>
            </div>
            <?php endif; ?>
        </div>
    </div>
</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/articles/index.blade.php ENDPATH**/ ?>