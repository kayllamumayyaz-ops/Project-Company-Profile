<?php $__env->startSection('content'); ?>
<article class="py-5 bg-white">
    <div class="container" style="max-width: 780px;">
        <a href="<?php echo e(route('articles')); ?>" class="small text-secondary text-decoration-none d-inline-block mb-4">&larr; Kembali ke Artikel &amp; Berita</a>
        <p class="small text-secondary mb-2"><?php echo e($article->category); ?> &middot; <?php echo e($article->published_at); ?> &middot; <?php echo e($article->author); ?></p>
        <h1 class="h2 heading-serif mb-4"><?php echo e($article->title); ?></h1>
        <img src="<?php echo e(asset($article->image)); ?>" alt="<?php echo e($article->title); ?>" class="w-100 rounded border mb-4" style="max-height: 360px; object-fit: cover;">
        <p class="fw-medium text-dark pb-4 mb-4 border-bottom"><?php echo e($article->summary); ?></p>
        <div class="text-secondary lh-lg" style="white-space: pre-line;"><?php echo e($article->content); ?></div>
    </div>
</article>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/articles/detail.blade.php ENDPATH**/ ?>