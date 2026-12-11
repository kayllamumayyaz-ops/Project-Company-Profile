<?php $__env->startSection('page_title', 'Laporan PDF'); ?>

<?php $__env->startSection('content'); ?>
<div class="card border shadow-none p-3 mb-4">
    <div class="d-flex flex-wrap justify-content-between align-items-end gap-3">
        <form method="GET" action="<?php echo e(route('admin.reports.index')); ?>" class="d-flex flex-wrap align-items-end gap-3">
            <div>
                <label class="form-label small fw-semibold text-uppercase mb-1">Jenis Laporan</label>
                <select name="type" onchange="this.form.submit()" class="form-select form-select-sm" style="min-width: 240px;">
                    <option value="services" <?php echo e($type === 'services' ? 'selected' : ''); ?>>Produk &amp; Layanan MICE</option>
                    <option value="articles" <?php echo e($type === 'articles' ? 'selected' : ''); ?>>Artikel &amp; Berita</option>
                    <option value="hotels" <?php echo e($type === 'hotels' ? 'selected' : ''); ?>>Unit Hotel Parador</option>
                </select>
            </div>
        </form>

        <a href="<?php echo e(route('admin.reports.pdf', ['type' => $type, 'category' => $category])); ?>" class="btn btn-parador btn-sm px-4 py-2">
            Export PDF
        </a>
    </div>
</div>

<div class="card border shadow-none">
    <div class="table-responsive">
        <?php if($type === 'services'): ?>
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Nama Paket</th>
                    <th>Hotel</th>
                    <th>Kategori</th>
                    <th class="text-end">Pax</th>
                    <th class="text-end pe-3">Harga</th>
                </tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $services; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $s): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td class="ps-3"><?php echo e($i + 1); ?></td>
                    <td class="fw-medium"><?php echo e($s->title); ?></td>
                    <td><?php echo e($s->hotelUnit->name ?? '-'); ?></td>
                    <td><?php echo e($s->category); ?></td>
                    <td class="text-end"><?php echo e($s->capacity_pax); ?></td>
                    <td class="text-end pe-3">Rp <?php echo e(number_format($s->price_start, 0, ',', '.')); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
        <?php elseif($type === 'articles'): ?>
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Penulis</th>
                    <th class="pe-3">Tanggal</th>
                </tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $articles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $a): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td class="ps-3"><?php echo e($i + 1); ?></td>
                    <td class="fw-medium"><?php echo e($a->title); ?></td>
                    <td><?php echo e($a->category); ?></td>
                    <td><?php echo e($a->author); ?></td>
                    <td class="pe-3"><?php echo e($a->published_at); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
        <?php else: ?>
        <table class="table table-hover align-middle mb-0 small">
            <thead class="table-light text-uppercase text-secondary">
                <tr>
                    <th class="ps-3">No</th>
                    <th>Nama Hotel</th>
                    <th>Merek</th>
                    <th>Kota</th>
                    <th class="pe-3">Telepon</th>
                </tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $hotels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $h): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td class="ps-3"><?php echo e($i + 1); ?></td>
                    <td class="fw-medium"><?php echo e($h->name); ?></td>
                    <td><?php echo e($h->brand); ?></td>
                    <td><?php echo e($h->city); ?></td>
                    <td class="pe-3"><?php echo e($h->phone); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
        <?php endif; ?>
    </div>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/reports/index.blade.php ENDPATH**/ ?>