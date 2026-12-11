<?php $__env->startSection('page_title', $article->exists ? 'Edit Artikel' : 'Tambah Artikel'); ?>

<?php $__env->startSection('content'); ?>
<div class="card border shadow-none p-4" style="max-width: 720px;">
    <form action="<?php echo e($article->exists ? route('admin.articles.update', $article) : route('admin.articles.store')); ?>" method="POST" enctype="multipart/form-data">
        <?php echo csrf_field(); ?>
        <?php if($article->exists): ?> <?php echo method_field('PUT'); ?> <?php endif; ?>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Judul Artikel</label>
            <input type="text" name="title" value="<?php echo e(old('title', $article->title)); ?>" class="form-control form-control-sm <?php $__errorArgs = ['title'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>">
            <?php $__errorArgs = ['title'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
        </div>

        <div class="row g-3 mb-3">
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Kategori</label>
                <input type="text" name="category" value="<?php echo e(old('category', $article->category ?? 'Berita Perusahaan')); ?>" class="form-control form-control-sm">
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Penulis</label>
                <input type="text" name="author" value="<?php echo e(old('author', $article->author ?? 'Tim Komunikasi Parador')); ?>" class="form-control form-control-sm">
            </div>
            <div class="col-sm-4">
                <label class="form-label small fw-semibold text-uppercase">Tanggal</label>
                <input type="date" name="published_at" value="<?php echo e(old('published_at', $article->published_at ?? date('Y-m-d'))); ?>" class="form-control form-control-sm">
            </div>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Status</label>
            <select name="status" class="form-select form-select-sm">
                <option value="published" <?php echo e(old('status', $article->status) === 'published' ? 'selected' : ''); ?>>Terbit</option>
                <option value="draft" <?php echo e(old('status', $article->status) === 'draft' ? 'selected' : ''); ?>>Draft</option>
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Ringkasan</label>
            <textarea name="summary" rows="2" class="form-control form-control-sm <?php $__errorArgs = ['summary'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>"><?php echo e(old('summary', $article->summary)); ?></textarea>
            <?php $__errorArgs = ['summary'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
        </div>

        <div class="mb-3">
            <label class="form-label small fw-semibold text-uppercase">Isi Artikel</label>
            <textarea name="content" rows="5" class="form-control form-control-sm <?php $__errorArgs = ['content'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>"><?php echo e(old('content', $article->content)); ?></textarea>
            <?php $__errorArgs = ['content'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
        </div>

        <div class="mb-4">
            <label class="form-label small fw-semibold text-uppercase">Upload Gambar Sampul</label>
            <?php if($article->image): ?>
                <div class="mb-2">
                    <img src="<?php echo e(asset($article->image)); ?>" alt="<?php echo e($article->title); ?>" class="rounded border" style="height: 85px; object-fit: cover;">
                </div>
            <?php endif; ?>
            <input type="file" name="image_file" accept="image/*" class="form-control form-control-sm <?php $__errorArgs = ['image_file'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>">
            <input type="hidden" name="image" value="<?php echo e(old('image', $article->image ?: '/images/parador-aerial.jpeg')); ?>">
            <?php $__errorArgs = ['image_file'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
        </div>

        <div class="d-flex gap-2">
            <button type="submit" class="btn btn-parador btn-sm px-4">Simpan</button>
            <a href="<?php echo e(route('admin.articles.index')); ?>" class="btn btn-outline-secondary btn-sm px-3">Batal</a>
        </div>
    </form>
</div>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.admin', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/admin/articles/form.blade.php ENDPATH**/ ?>