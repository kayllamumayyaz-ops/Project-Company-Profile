<!doctype html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <style>
        .header p { margin: 0; font-size: 9px; color: #cbd5e1; }
        h2 { font-size: 10px; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
        th { background: #f1f5f9; font-size: 10px; text-transform: uppercase; }
        .right { text-align: right; }
    </style>
</head>
<body>
    <div class="header">
        <h1><?php echo e(strtoupper($profile->company_name ?? 'PARADOR HOTELS & RESORTS MANAGEMENT')); ?></h1>
        <p><?php echo e($profile->address ?? ''); ?> | Telp: <?php echo e($profile->phone ?? ''); ?></p>
        <p>Dicetak pada: <?php echo e(date('d-m-Y H:i')); ?></p>
    </div>

    <?php if($type === 'services'): ?>
        <h2>LAPORAN DATA PRODUK &amp; LAYANAN MICE</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Nama Paket / Venue</th><th>Unit Hotel</th><th>Kategori</th><th class="right">Pax</th><th class="right">Harga Mulai</th></tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $services; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $s): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td><?php echo e($i + 1); ?></td>
                    <td><?php echo e($s->title); ?></td>
                    <td><?php echo e($s->hotelUnit->name ?? '-'); ?></td>
                    <td><?php echo e($s->category); ?></td>
                    <td class="right"><?php echo e($s->capacity_pax); ?></td>
                    <td class="right">Rp <?php echo e(number_format($s->price_start, 0, ',', '.')); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
    <?php elseif($type === 'articles'): ?>
        <h2>LAPORAN DATA ARTIKEL &amp; BERITA</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Judul Artikel</th><th>Kategori</th><th>Penulis</th><th>Tanggal</th></tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $articles; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $a): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td><?php echo e($i + 1); ?></td>
                    <td><?php echo e($a->title); ?></td>
                    <td><?php echo e($a->category); ?></td>
                    <td><?php echo e($a->author); ?></td>
                    <td><?php echo e($a->published_at); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
    <?php else: ?>
        <h2>LAPORAN DATA UNIT HOTEL PARADOR</h2>
        <table>
            <thead>
                <tr><th>No</th><th>Nama Unit Hotel</th><th>Merek</th><th>Kota</th><th>Telepon</th></tr>
            </thead>
            <tbody>
                <?php $__currentLoopData = $hotels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $h): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <tr>
                    <td><?php echo e($i + 1); ?></td>
                    <td><?php echo e($h->name); ?></td>
                    <td><?php echo e($h->brand); ?></td>
                    <td><?php echo e($h->city); ?></td>
                    <td><?php echo e($h->phone); ?></td>
                </tr>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </tbody>
        </table>
    <?php endif; ?>
</body>
</html>
<?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/reports/pdf.blade.php ENDPATH**/ ?>