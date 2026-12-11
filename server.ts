import express from 'express';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';
import {
  clearSessionCookie,
  createSessionCookie,
  getSessionAdmin,
  requireAdminMiddleware,
} from './server/auth';
import { generateReportPdfBuffer, type ReportType } from './server/pdf';
import {
  slugify,
  validateArticleInput,
  validateContactInput,
  validateGalleryInput,
  validateHotelInput,
  validateLoginInput,
  validateProfileInput,
  validateServiceInput,
} from './src/lib/validation';
import type { ServiceCategory } from './src/types';

const UPLOAD_DIR = path.resolve(process.cwd(), 'public/images/uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const base = slugify(path.basename(file.originalname, ext)) || 'image';
    cb(null, `${base}-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format gambar harus JPG, JPEG, PNG, atau WEBP.'));
    }
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '4mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Serve public/images explicitly so newly uploaded files are immediately reachable
  app.use(
    '/images',
    express.static(path.resolve(process.cwd(), 'public/images'))
  );

  // ---------------- PUBLIC ROUTES ----------------
  app.get('/api/public/home', (_req, res) => {
    res.json({
      profile: db.getProfile(),
      hotels: db.getHotels(),
      services: db.getServices(),
      articles: db.getArticles(true),
      gallery: db.getGallery(),
    });
  });

  app.get('/api/public/hotels/:slug', (req, res) => {
    const hotels = db.getHotels();
    const target = decodeURIComponent(req.params.slug);
    const hotel = hotels.find(
      (h) =>
        h.slug === target ||
        h.name.toLowerCase() === target.toLowerCase()
    );
    if (!hotel) {
      res.status(404).json({ message: 'Unit hotel tidak ditemukan.' });
      return;
    }
    const services = db
      .getServices()
      .filter((s) => s.hotelId === hotel.id);
    const gallery = db
      .getGallery()
      .filter((g) => g.hotelId === hotel.id);
    res.json({ hotel, services, gallery });
  });

  app.get('/api/public/articles/:slug', (req, res) => {
    const article = db
      .getArticles(true)
      .find((a) => a.slug === req.params.slug);
    if (!article) {
      res.status(404).json({ message: 'Artikel tidak ditemukan.' });
      return;
    }
    res.json({ article });
  });

  app.post('/api/public/contact', (req, res) => {
    const validation = validateContactInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Mohon periksa kembali isian formulir Anda.',
        errors: validation.errors,
      });
      return;
    }
    const created = db.createMessage({
      fullName: String(req.body.fullName).trim(),
      email: String(req.body.email).trim(),
      phone: String(req.body.phone).trim(),
      subject: String(req.body.subject).trim(),
      message: String(req.body.message).trim(),
    });
    res.status(201).json({
      message:
        'Pesan & permintaan penawaran Anda berhasil dikirim. Tim MICE kami akan segera menghubungi Anda.',
      data: created,
    });
  });

  // ---------------- MANUAL AUTH ROUTES ----------------
  app.post('/api/auth/login', (req, res) => {
    const validation = validateLoginInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Email dan kata sandi wajib diisi dengan benar.',
        errors: validation.errors,
      });
      return;
    }
    const admin = db.findAdminByEmail(String(req.body.email));
    if (!admin || !bcrypt.compareSync(String(req.body.password), admin.passwordHash)) {
      res.status(401).json({
        message: 'Email atau kata sandi tidak sesuai.',
        errors: { email: 'Kredensial login tidak cocok.' },
      });
      return;
    }
    const token = createSessionCookie(req, res, admin.id, admin.email);
    res.json({
      token,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    clearSessionCookie(req, res);
    res.json({ message: 'Logout berhasil.' });
  });

  app.get('/api/auth/me', (req, res) => {
    const admin = getSessionAdmin(req);
    res.json({ authenticated: Boolean(admin), user: admin ?? null });
  });

  // ---------------- PROTECTED ADMIN ROUTES ----------------
  app.use('/api/admin', requireAdminMiddleware);

  app.get('/api/admin/images', (_req, res) => {
    const baseDir = path.resolve(process.cwd(), 'public/images');
    const files: string[] = [];
    if (fs.existsSync(baseDir)) {
      for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
        if (entry.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
          files.push(`/images/${entry.name}`);
        }
      }
    }
    if (fs.existsSync(UPLOAD_DIR)) {
      for (const entry of fs.readdirSync(UPLOAD_DIR, { withFileTypes: true })) {
        if (entry.isFile() && /\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
          files.push(`/images/uploads/${entry.name}`);
        }
      }
    }
    res.json({ images: files });
  });

  app.post('/api/admin/upload', (req, res) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        res.status(422).json({
          message: err instanceof Error ? err.message : 'Gagal mengunggah gambar.',
        });
        return;
      }
      if (!req.file) {
        res.status(422).json({ message: 'File gambar wajib dipilih.' });
        return;
      }
      res.status(201).json({
        url: `/images/uploads/${req.file.filename}`,
        filename: req.file.filename,
      });
    });
  });

  app.get('/api/admin/dashboard', (_req, res) => {
    res.json({
      summary: db.getSummary(),
      recentArticles: db.getArticles(false).slice(0, 5),
      recentMessages: db.getMessages().slice(0, 5),
      services: db.getServices().slice(0, 5),
    });
  });

  // Profile CRUD (Read/Update)
  app.get('/api/admin/profile', (_req, res) => {
    res.json({ profile: db.getProfile() });
  });

  app.put('/api/admin/profile', (req, res) => {
    const validation = validateProfileInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi profil perusahaan gagal.',
        errors: validation.errors,
      });
      return;
    }
    const updated = db.updateProfile(req.body);
    res.json({ profile: updated, message: 'Profil perusahaan berhasil diperbarui.' });
  });

  // Hotels CRUD
  app.get('/api/admin/hotels', (_req, res) => {
    res.json({ hotels: db.getHotels() });
  });

  app.post('/api/admin/hotels', (req, res) => {
    const validation = validateHotelInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi data unit hotel gagal.',
        errors: validation.errors,
      });
      return;
    }
    const created = db.createHotel({
      name: String(req.body.name).trim(),
      slug: slugify(String(req.body.name)),
      brand: String(req.body.brand).trim(),
      city: String(req.body.city).trim(),
      shortDescription: String(req.body.shortDescription).trim(),
      description: String(req.body.description || req.body.shortDescription).trim(),
      address: String(req.body.address).trim(),
      phone: String(req.body.phone || '(021) 5421 7000').trim(),
      image: String(req.body.image).trim(),
    });
    res.status(201).json({ hotel: created, message: 'Unit hotel berhasil ditambahkan.' });
  });

  app.put('/api/admin/hotels/:id', (req, res) => {
    const id = Number(req.params.id);
    const validation = validateHotelInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi pembaruan unit hotel gagal.',
        errors: validation.errors,
      });
      return;
    }
    const updated = db.updateHotel(id, {
      name: String(req.body.name).trim(),
      slug: slugify(String(req.body.name)),
      brand: String(req.body.brand).trim(),
      city: String(req.body.city).trim(),
      shortDescription: String(req.body.shortDescription).trim(),
      description: String(req.body.description || req.body.shortDescription).trim(),
      address: String(req.body.address).trim(),
      phone: String(req.body.phone || '(021) 5421 7000').trim(),
      image: String(req.body.image).trim(),
    });
    if (!updated) {
      res.status(404).json({ message: 'Unit hotel tidak ditemukan.' });
      return;
    }
    res.json({ hotel: updated, message: 'Unit hotel berhasil diperbarui.' });
  });

  app.delete('/api/admin/hotels/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!db.deleteHotel(id)) {
      res.status(404).json({ message: 'Unit hotel tidak ditemukan.' });
      return;
    }
    res.json({ message: 'Unit hotel berhasil dihapus.' });
  });

  // Services / Produk & Layanan CRUD
  app.get('/api/admin/services', (_req, res) => {
    res.json({ services: db.getServices(), hotels: db.getHotels() });
  });

  app.post('/api/admin/services', (req, res) => {
    const validation = validateServiceInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi produk & layanan gagal.',
        errors: validation.errors,
      });
      return;
    }
    const facilitiesRaw = Array.isArray(req.body.facilities)
      ? req.body.facilities
      : String(req.body.facilities || '')
          .split('\n')
          .map((s: string) => s.trim())
          .filter(Boolean);

    const created = db.createService({
      hotelId: Number(req.body.hotelId),
      title: String(req.body.title).trim(),
      slug: `${slugify(String(req.body.title))}-${Date.now().toString().slice(-4)}`,
      category: String(req.body.category) as ServiceCategory,
      capacityPax: Number(req.body.capacityPax),
      priceStart: Number(req.body.priceStart),
      summary: String(req.body.summary).trim(),
      description: String(req.body.description).trim(),
      facilities: facilitiesRaw,
      image: String(req.body.image).trim(),
      isFeatured: Boolean(req.body.isFeatured),
    });
    res.status(201).json({ service: created, message: 'Produk & layanan berhasil ditambahkan.' });
  });

  app.put('/api/admin/services/:id', (req, res) => {
    const id = Number(req.params.id);
    const validation = validateServiceInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi pembaruan layanan gagal.',
        errors: validation.errors,
      });
      return;
    }
    const facilitiesRaw = Array.isArray(req.body.facilities)
      ? req.body.facilities
      : String(req.body.facilities || '')
          .split('\n')
          .map((s: string) => s.trim())
          .filter(Boolean);

    const updated = db.updateService(id, {
      hotelId: Number(req.body.hotelId),
      title: String(req.body.title).trim(),
      category: String(req.body.category) as ServiceCategory,
      capacityPax: Number(req.body.capacityPax),
      priceStart: Number(req.body.priceStart),
      summary: String(req.body.summary).trim(),
      description: String(req.body.description).trim(),
      facilities: facilitiesRaw,
      image: String(req.body.image).trim(),
      isFeatured: Boolean(req.body.isFeatured),
    });
    if (!updated) {
      res.status(404).json({ message: 'Produk & layanan tidak ditemukan.' });
      return;
    }
    res.json({ service: updated, message: 'Produk & layanan berhasil diperbarui.' });
  });

  app.delete('/api/admin/services/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!db.deleteService(id)) {
      res.status(404).json({ message: 'Produk & layanan tidak ditemukan.' });
      return;
    }
    res.json({ message: 'Produk & layanan berhasil dihapus.' });
  });

  // Articles CRUD
  app.get('/api/admin/articles', (_req, res) => {
    res.json({ articles: db.getArticles(false) });
  });

  app.post('/api/admin/articles', (req, res) => {
    const validation = validateArticleInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi artikel gagal.',
        errors: validation.errors,
      });
      return;
    }
    const created = db.createArticle({
      title: String(req.body.title).trim(),
      slug: `${slugify(String(req.body.title))}-${Date.now().toString().slice(-4)}`,
      category: String(req.body.category).trim(),
      author: String(req.body.author).trim(),
      summary: String(req.body.summary).trim(),
      content: String(req.body.content).trim(),
      image: String(req.body.image).trim(),
      publishedAt: String(req.body.publishedAt).trim(),
      status: req.body.status === 'draft' ? 'draft' : 'published',
    });
    res.status(201).json({ article: created, message: 'Artikel berhasil ditambahkan.' });
  });

  app.put('/api/admin/articles/:id', (req, res) => {
    const id = Number(req.params.id);
    const validation = validateArticleInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi pembaruan artikel gagal.',
        errors: validation.errors,
      });
      return;
    }
    const updated = db.updateArticle(id, {
      title: String(req.body.title).trim(),
      category: String(req.body.category).trim(),
      author: String(req.body.author).trim(),
      summary: String(req.body.summary).trim(),
      content: String(req.body.content).trim(),
      image: String(req.body.image).trim(),
      publishedAt: String(req.body.publishedAt).trim(),
      status: req.body.status === 'draft' ? 'draft' : 'published',
    });
    if (!updated) {
      res.status(404).json({ message: 'Artikel tidak ditemukan.' });
      return;
    }
    res.json({ article: updated, message: 'Artikel berhasil diperbarui.' });
  });

  app.delete('/api/admin/articles/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!db.deleteArticle(id)) {
      res.status(404).json({ message: 'Artikel tidak ditemukan.' });
      return;
    }
    res.json({ message: 'Artikel berhasil dihapus.' });
  });

  // Gallery CRUD
  app.get('/api/admin/gallery', (_req, res) => {
    res.json({ gallery: db.getGallery(), hotels: db.getHotels() });
  });

  app.post('/api/admin/gallery', (req, res) => {
    const validation = validateGalleryInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi galeri gagal.',
        errors: validation.errors,
      });
      return;
    }
    const created = db.createGallery({
      title: String(req.body.title).trim(),
      category: String(req.body.category).trim(),
      hotelId: req.body.hotelId ? Number(req.body.hotelId) : null,
      caption: String(req.body.caption).trim(),
      image: String(req.body.image).trim(),
    });
    res.status(201).json({ item: created, message: 'Foto galeri berhasil ditambahkan.' });
  });

  app.put('/api/admin/gallery/:id', (req, res) => {
    const id = Number(req.params.id);
    const validation = validateGalleryInput(req.body ?? {});
    if (!validation.valid) {
      res.status(422).json({
        message: 'Validasi pembaruan galeri gagal.',
        errors: validation.errors,
      });
      return;
    }
    const updated = db.updateGallery(id, {
      title: String(req.body.title).trim(),
      category: String(req.body.category).trim(),
      hotelId: req.body.hotelId ? Number(req.body.hotelId) : null,
      caption: String(req.body.caption).trim(),
      image: String(req.body.image).trim(),
    });
    if (!updated) {
      res.status(404).json({ message: 'Item galeri tidak ditemukan.' });
      return;
    }
    res.json({ item: updated, message: 'Item galeri berhasil diperbarui.' });
  });

  app.delete('/api/admin/gallery/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!db.deleteGallery(id)) {
      res.status(404).json({ message: 'Item galeri tidak ditemukan.' });
      return;
    }
    res.json({ message: 'Item galeri berhasil dihapus.' });
  });

  // Messages CRUD
  app.get('/api/admin/messages', (_req, res) => {
    res.json({ messages: db.getMessages() });
  });

  app.patch('/api/admin/messages/:id', (req, res) => {
    const id = Number(req.params.id);
    const status = req.body?.status;
    if (!['unread', 'read', 'replied'].includes(status)) {
      res.status(422).json({ message: 'Status pesan tidak valid.' });
      return;
    }
    const updated = db.updateMessageStatus(id, status);
    if (!updated) {
      res.status(404).json({ message: 'Pesan tidak ditemukan.' });
      return;
    }
    res.json({ messageItem: updated, message: 'Status pesan diperbarui.' });
  });

  app.delete('/api/admin/messages/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!db.deleteMessage(id)) {
      res.status(404).json({ message: 'Pesan tidak ditemukan.' });
      return;
    }
    res.json({ message: 'Pesan berhasil dihapus.' });
  });

  // Report PDF Export
  app.get('/api/admin/reports/pdf', async (req, res) => {
    const rawType = String(req.query.type || 'services');
    const type: ReportType = ['services', 'articles', 'hotels', 'messages'].includes(
      rawType
    )
      ? (rawType as ReportType)
      : 'services';
    const category = req.query.category ? String(req.query.category) : undefined;
    const inline = req.query.preview === '1';

    try {
      const pdfBuffer = await generateReportPdfBuffer(type, category);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `${inline ? 'inline' : 'attachment'}; filename="laporan-${type}-parador.pdf"`
      );
      res.send(pdfBuffer);
    } catch (err) {
      res.status(500).json({
        message: 'Gagal membuat file PDF laporan.',
      });
    }
  });

  // ---------------- VITE / STATIC SPA FALLBACK ----------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Parador Hotels server listening on http://localhost:${PORT}`);
  });
}

startServer();
