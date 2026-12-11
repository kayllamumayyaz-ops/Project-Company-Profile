<?php $__env->startSection('page_title', 'Galeri Foto'); ?>

<?php $__env->startSection('content'); ?>
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Galeri Foto</h2>
    <a href="<?php echo e(route('admin.gallery.create')); ?>" class="btn btn-parador btn-sm px-3">+ Tambah Foto</a>
</div>

<div class="row g-3">
    <?php $__empty_1 = true; $__currentLoopData = $items; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $item): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
    <div class="col-sm-6 col-lg-3">
        <div class="card border shadow-none h-100">
            <img src="<?php echo e(asset($item->image)); ?>" alt="<?php echo e($item->title); ?>" class="card-img-top" style="height: 165px; object-fit: cover;">
            <div class="card-body d-flex flex-column p-3">
                <p class="small text-secondary mb-1"><?php echo e($item->category); ?></p>
                <h3 class="h6 fw-bold mb-1"><?php echo e($item->title); ?></h3>
                <p class="small text-secondary flex-grow-1 mb-3"><?php echo e($item->caption); ?></p>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <a href="<?php echo e(route('admin.gallery.edit', $item)); ?>" class="btn btn-outline-secondary btn-sm">Edit</a>
                    <form action="<?php echo e(route('admin.gallery.destroy', $item)); ?>" method="POST" onsubmit="return confirm('Hapus foto ini?')">
                        <?php echo csrf_field(); ?>
                        <?php echo method_field('DELETE'); ?>
                        <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
    <div class="col-12">
        <div class="card border shadow-none p-4 text-center text-secondary small">Belum ada data galeri.</div>
    </div>
    <?php endif; ?>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/gallery/index.blade.php ENDPATH**/ ?>