<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $__env->yieldContent('title', $profile->company_name ?? 'Parador Hotels & Resorts Management'); ?></title>

    <?php if(file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot'))): ?>
        <?php echo app('Illuminate\Foundation\Vite')(['resources/css/app.css', 'resources/js/app.js']); ?>
    <?php else: ?>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <?php endif; ?>

    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #ffffff;
            color: #1e293b;
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            margin: 0;
        }
        main {
            flex: 1;
        }
        .navbar-parador {
            background-color: #16181c;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .navbar-parador .navbar-brand {
            font-weight: 700;
            letter-spacing: 1px;
            font-size: 1rem;
        }
        .navbar-parador .nav-link {
            color: #cbd5e1;
            font-size: 0.9rem;
            font-weight: 500;
        }
        .navbar-parador .nav-link:hover,
        .navbar-parador .nav-link.active {
            color: #ffffff;
        }
        .hero-banner {
            position: relative;
            background-color: #181a1f;
            color: #ffffff;
            overflow: hidden;
        }
        .hero-banner img.hero-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .hero-banner .hero-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.78));
        }
        .hero-banner .hero-content {
            position: relative;
            z-index: 2;
        }
        .heading-serif {
            font-family: Georgia, 'Times New Roman', serif;
            font-weight: 700;
        }
        .card-parador {
            border: 1px solid #e2e8f0;
            border-radius: 0.5rem;
            overflow: hidden;
            background-color: #ffffff;
        }
        .btn-parador {
            background-color: #16181c;
            color: #ffffff;
            border: 1px solid #16181c;
            font-size: 0.78rem;
            font-weight: 600;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }
        .btn-parador:hover {
            background-color: #272b33;
            color: #ffffff;
        }
        .footer-parador {
            background-color: #16181c;
            color: #cbd5e1;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
    </style>
</head>
<body>
    <?php echo $__env->make('partials.navbar', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?>

    <main>
        <?php echo $__env->yieldContent('content'); ?>
    </main>

    <?php echo $__env->make('partials.footer', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?>

    <?php if(!file_exists(public_path('build/manifest.json')) && !file_exists(public_path('hot'))): ?>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <?php endif; ?>
</body>
</html>
<?php /**PATH C:\laragon\www\project-company-profile\resources\views/layouts/app.blade.php ENDPATH**/ ?>