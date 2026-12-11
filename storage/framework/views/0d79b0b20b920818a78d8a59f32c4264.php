<?php $__env->startSection('page_title', 'Pesan Masuk'); ?>

<?php $__env->startSection('content'); ?>
<div class="d-grid gap-3">
    <?php $__empty_1 = true; $__currentLoopData = $messages; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $msg): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
    <div class="card border shadow-none p-3">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
            <div>
                <p class="small text-secondary mb-1">
                    <?php echo e($msg->full_name); ?> &middot; <?php echo e($msg->email); ?> &middot; <?php echo e($msg->phone); ?>

                    <span class="badge ms-1 <?php echo e($msg->status === 'replied' ? 'text-bg-success' : 'text-bg-secondary'); ?>"><?php echo e(strtoupper($msg->status)); ?></span>
                </p>
                <h3 class="h6 fw-bold mb-1"><?php echo e($msg->subject); ?></h3>
                <p class="small text-dark mb-0"><?php echo e($msg->message); ?></p>
            </div>
            <div class="d-flex gap-2">
                <form action="<?php echo e(route('admin.messages.status', $msg)); ?>" method="POST">
                    <?php echo csrf_field(); ?>
                    <?php echo method_field('PATCH'); ?>
                    <input type="hidden" name="status" value="replied">
                    <button type="submit" class="btn btn-dark btn-sm">Tandai Dibalas</button>
                </form>
                <form action="<?php echo e(route('admin.messages.destroy', $msg)); ?>" method="POST" onsubmit="return confirm('Hapus pesan ini?')">
                    <?php echo csrf_field(); ?>
                    <?php echo method_field('DELETE'); ?>
                    <button type="submit" class="btn btn-outline-danger btn-sm">Hapus</button>
                </form>
            </div>
        </div>
    </div>
    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
    <div class="card border shadow-none p-5 text-center text-secondary small">
        Belum ada pesan masuk.
    </div>
    <?php endif; ?>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/messages/index.blade.php ENDPATH**/ ?>