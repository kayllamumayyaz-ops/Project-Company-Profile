<?php $__env->startSection('page_title', 'Produk & Layanan'); ?>

<?php $__env->startSection('content'); ?>
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Produk &amp; Layanan MICE</h2>
    <a href="<?php echo e(route('admin.services.create')); ?>" class="btn btn-parador btn-sm px-3">+ Tambah Paket</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Foto</th>
                    <th>Nama Paket</th>
                    <th>Unit Hotel</th>
                    <th>Kategori</th>
                    <th>Pax</th>
                    <th>Harga</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php $__empty_1 = true; $__currentLoopData = $services; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $svc): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                <tr>
                    <td class="ps-3">
                        <img src="<?php echo e(asset($svc->image)); ?>" alt="<?php echo e($svc->title); ?>" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold"><?php echo e($svc->title); ?></td>
                    <td><?php echo e($svc->hotelUnit->name ?? '-'); ?></td>
                    <td><?php echo e($svc->category); ?></td>
                    <td><?php echo e($svc->capacity_pax); ?></td>
                    <td>Rp <?php echo e(number_format($svc->price_start, 0, ',', '.')); ?></td>
                    <td class="text-end pe-3">
                        <a href="<?php echo e(route('admin.services.edit', $svc)); ?>" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="<?php echo e(route('admin.services.destroy', $svc)); ?>" method="POST" class="d-inline" onsubmit="return confirm('Hapus paket layanan ini?')">
                            <?php echo csrf_field(); ?>
                            <?php echo method_field('DELETE'); ?>
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                <tr>
                    <td colspan="7" class="text-center text-secondary py-4">Belum ada data produk &amp; layanan.</td>
                </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/services/index.blade.php ENDPATH**/ ?>