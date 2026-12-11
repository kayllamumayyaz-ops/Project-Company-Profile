<?php $__env->startSection('content'); ?>
<section class="hero-banner py-5 text-center">
    <img src="<?php echo e(asset($profile->hero_image)); ?>" alt="Hubungi Kami" class="hero-bg" style="opacity: 0.35;">
    <div class="container hero-content py-4">
        <p class="text-uppercase small fw-semibold text-light opacity-75 mb-2" style="letter-spacing: 0.15em;">Get In Touch</p>
        <h1 class="h2 heading-serif mb-2">Hubungi Kami</h1>
        <p class="small text-light opacity-75 mb-0">Tim reservasi dan MICE Specialist siap membantu kebutuhan acara Anda.</p>
    </div>
</section>

<section class="py-5 bg-white">
    <div class="container py-2">
        <div class="row g-5">
            <div class="col-lg-5">
                <h2 class="h4 heading-serif mb-4"><?php echo e($profile->company_name); ?></h2>
                <div class="d-grid gap-3">
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Alamat Kantor</p>
                        <p class="text-secondary mb-0"><?php echo e($profile->address); ?></p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Telepon &amp; WhatsApp</p>
                        <p class="text-secondary mb-0"><?php echo e($profile->phone); ?></p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Email Resmi</p>
                        <p class="text-secondary mb-0"><?php echo e($profile->email); ?></p>
                    </div>
                    <div class="border rounded p-3 small">
                        <p class="fw-bold text-uppercase mb-1">Jam Operasional</p>
                        <p class="text-secondary mb-0"><?php echo e($profile->operating_hours); ?></p>
                    </div>
                </div>
            </div>

            <div class="col-lg-7">
                <div class="card-parador p-4">
                    <h2 class="h6 fw-bold text-uppercase mb-4">Kirim Pesan / Permintaan Penawaran</h2>

                    <?php if(session('success')): ?>
                        <div class="alert alert-success small"><?php echo e(session('success')); ?></div>
                    <?php endif; ?>

                    <form action="<?php echo e(route('contact.submit')); ?>" method="POST">
                        <?php echo csrf_field(); ?>
                        <div class="row g-3 mb-3">
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Nama Lengkap</label>
                                <input type="text" name="full_name" value="<?php echo e(old('full_name')); ?>" class="form-control form-control-sm <?php $__errorArgs = ['full_name'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>">
                                <?php $__errorArgs = ['full_name'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
                            </div>
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Alamat Email</label>
                                <input type="email" name="email" value="<?php echo e(old('email')); ?>" class="form-control form-control-sm <?php $__errorArgs = ['email'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>">
                                <?php $__errorArgs = ['email'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Nomor Telepon / WA</label>
                                <input type="text" name="phone" value="<?php echo e(old('phone')); ?>" class="form-control form-control-sm <?php $__errorArgs = ['phone'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>">
                                <?php $__errorArgs = ['phone'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
                            </div>
                            <div class="col-sm-6">
                                <label class="form-label small fw-semibold text-uppercase">Subjek / Pilihan Hotel</label>
                                <select name="subject" class="form-select form-select-sm">
                                    <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                                    <?php $__currentLoopData = $hotels; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $h): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                                        <option value="<?php echo e($h->name); ?>" <?php echo e(str_contains($selectedSubject, $h->name) ? 'selected' : ''); ?>><?php echo e($h->name); ?></option>
                                    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
                                </select>
                            </div>
                        </div>

                        <div class="mb-4">
                            <label class="form-label small fw-semibold text-uppercase">Pesan / Detail Acara</label>
                            <textarea name="message" rows="4" class="form-control form-control-sm <?php $__errorArgs = ['message'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>"><?php echo e(old('message')); ?></textarea>
                            <?php $__errorArgs = ['message'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
                        </div>

                        <button type="submit" class="btn btn-parador w-100 py-2">Kirim Pesan</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\laragon\www\project-company-profile\resources\views/contact.blade.php ENDPATH**/ ?>