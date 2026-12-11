<?php $__env->startSection('page_title', 'Artikel & Berita'); ?>

<?php $__env->startSection('content'); ?>
<div class="d-flex justify-content-between align-items-center mb-3">
    <h2 class="h6 fw-bold mb-0">Daftar Artikel &amp; Berita</h2>
    <a href="<?php echo e(route('admin.articles.create')); ?>" class="btn btn-parador btn-sm px-3">+ Tambah Artikel</a>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">Sampul</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Tanggal</th>
                    <th>Status</th>
                    <th class="text-end pe-3">Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php $__empty_1 = true; $__currentLoopData = $articles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $art): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                <tr>
                    <td class="ps-3">
                        <img src="<?php echo e(asset($art->image)); ?>" alt="<?php echo e($art->title); ?>" class="rounded" style="width: 64px; height: 42px; object-fit: cover;">
                    </td>
                    <td class="fw-semibold"><?php echo e($art->title); ?></td>
                    <td><?php echo e($art->category); ?></td>
                    <td><?php echo e($art->published_at); ?></td>
                    <td>
                        <span class="badge <?php echo e($art->status === 'published' ? 'text-bg-success' : 'text-bg-secondary'); ?>">
                            <?php echo e($art->status === 'published' ? 'Terbit' : 'Draft'); ?>

                        </span>
                    </td>
                    <td class="text-end pe-3">
                        <a href="<?php echo e(route('admin.articles.edit', $art)); ?>" class="btn btn-outline-secondary btn-sm">Edit</a>
                        <form action="<?php echo e(route('admin.articles.destroy', $art)); ?>" method="POST" class="d-inline" onsubmit="return confirm('Hapus artikel ini?')">
                            <?php echo csrf_field(); ?>
                            <?php echo method_field('DELETE'); ?>
                            <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                        </form>
                    </td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                <tr>
                    <td colspan="6" class="text-center text-secondary py-4">Belum ada data artikel.</td>
                </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/articles/index.blade.php ENDPATH**/ ?>