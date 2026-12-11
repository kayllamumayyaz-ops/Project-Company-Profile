<?php $__env->startSection('page_title', 'Unit Hotel'); ?>

<?php $__env->startSection('content'); ?>
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Unit Hotel</h2>
    <a href="<?php echo e(route('admin.hotels.create')); ?>" class="btn btn-parador btn-sm px-3">+ Tambah Unit Hotel</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Foto</th>
                    <th>Nama Hotel</th>
                    <th>Merek</th>
                    <th>Kota</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php $__empty_1 = true; $__currentLoopData = $hotels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $hotel): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                <tr>
                    <td class="ps-3">
                        <img src="<?php echo e(asset($hotel->image)); ?>" alt="<?php echo e($hotel->name); ?>" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold"><?php echo e($hotel->name); ?></td>
                    <td><?php echo e($hotel->brand); ?></td>
                    <td><?php echo e($hotel->city); ?></td>
                    <td class="text-end pe-3">
                        <a href="<?php echo e(route('admin.hotels.edit', $hotel)); ?>" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="<?php echo e(route('admin.hotels.destroy', $hotel)); ?>" method="POST" class="d-inline" onsubmit="return confirm('Hapus unit hotel ini?')">
                            <?php echo csrf_field(); ?>
                            <?php echo method_field('DELETE'); ?>
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                <tr>
                    <td colspan="5" class="text-center text-secondary py-4">Belum ada data unit hotel.</td>
                </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/hotels/index.blade.php ENDPATH**/ ?>