<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Administrator - Parador Hotels</title>

    <?php if(file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot'))): ?>
        <?php echo app('Illuminate\Foundation\Vite')(['resources/css/app.css', 'resources/js/app.js']); ?>
    <?php else: ?>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <?php endif; ?>

    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f1f5f9;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
        .login-card {
            width: 100%;
            max-width: 420px;
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 0.5rem;
        }
        .btn-parador {
            background-color: #16181c;
            color: #ffffff;
            border: 1px solid #16181c;
            font-weight: 600;
        }
        .btn-parador:hover {
            background-color: #272b33;
            color: #ffffff;
        }
    </style>
</head>
<body>
    <div class="login-card p-4 p-sm-5 shadow-sm">
        <a href="<?php echo e(route('home')); ?>" class="small text-secondary text-decoration-none d-inline-block mb-4">&larr; Kembali ke Website Utama</a>

        <h1 class="h5 fw-bold text-dark mb-1">Login Administrator</h1>
        <p class="small text-secondary mb-4">Parador Hotels &amp; Resorts Management</p>

        <?php if(session('error')): ?>
            <div class="alert alert-danger small py-2"><?php echo e(session('error')); ?></div>
        <?php endif; ?>
        <?php if(session('status')): ?>
            <div class="alert alert-success small py-2"><?php echo e(session('status')); ?></div>
        <?php endif; ?>

        <form action="<?php echo e(route('login.post')); ?>" method="POST">
            <?php echo csrf_field(); ?>
            <div class="mb-3">
                <label class="form-label small fw-semibold text-uppercase text-secondary">Email Administrator</label>
                <input type="email" name="email" value="<?php echo e(old('email')); ?>" class="form-control form-control-sm py-2 <?php $__errorArgs = ['email'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>" placeholder="admin@parador-hotels.com">
                <?php $__errorArgs = ['email'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
            </div>

            <div class="mb-4">
                <label class="form-label small fw-semibold text-uppercase text-secondary">Kata Sandi</label>
                <input type="password" name="password" class="form-control form-control-sm py-2 <?php $__errorArgs = ['password'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> is-invalid <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>" placeholder="Masukkan kata sandi">
                <?php $__errorArgs = ['password'];
$__bag = $errors->getBag($__errorArgs[1] ?? 'default');
if ($__bag->has($__errorArgs[0])) :
if (isset($message)) { $__messageOriginal = $message; }
$message = $__bag->first($__errorArgs[0]); ?> <div class="invalid-feedback"><?php echo e($message); ?></div> <?php unset($message);
if (isset($__messageOriginal)) { $message = $__messageOriginal; }
endif;
unset($__errorArgs, $__bag); ?>
            </div>

            <button type="submit" class="btn btn-parador w-100 py-2">Masuk ke Dashboard</button>
        </form>

        <div class="mt-4 pt-3 border-top small text-secondary">
            <p class="fw-semibold text-dark mb-1">Akun Default:</p>
            <p class="mb-0">Email: admin@parador-hotels.com | Password: admin123</p>
        </div>
    </div>

    <?php if(!file_exists(public_path('build/manifest.json')) && !file_exists(public_path('hot'))): ?>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <?php endif; ?>
</body>
</html>
<?php /**PATH C:\laragon\www\project-company-profile\resources\views/auth/login.blade.php ENDPATH**/ ?>