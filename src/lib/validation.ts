export type ValidationErrors = Record<string, string>;

export interface ValidationResult {
  valid: boolean;
  errors: ValidationErrors;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateLoginInput(input: {
  email?: string;
  password?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.email || !input.email.trim()) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Format alamat email tidak valid.';
  }
  if (!input.password || input.password.length < 6) {
    errors.password = 'Kata sandi wajib diisi minimal 6 karakter.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateProfileInput(input: {
  companyName?: string;
  heroTitle?: string;
  heroDescription?: string;
  aboutTitle?: string;
  aboutDescription?: string;
  vision?: string;
  mission?: string;
  address?: string;
  phone?: string;
  email?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.companyName?.trim()) errors.companyName = 'Nama perusahaan wajib diisi.';
  if (!input.heroTitle?.trim()) errors.heroTitle = 'Judul utama hero wajib diisi.';
  if (!input.heroDescription?.trim() || input.heroDescription.trim().length < 20) {
    errors.heroDescription = 'Deskripsi hero minimal 20 karakter.';
  }
  if (!input.aboutTitle?.trim()) errors.aboutTitle = 'Judul tentang kami wajib diisi.';
  if (!input.aboutDescription?.trim() || input.aboutDescription.trim().length < 20) {
    errors.aboutDescription = 'Deskripsi profil minimal 20 karakter.';
  }
  if (!input.vision?.trim()) errors.vision = 'Visi perusahaan wajib diisi.';
  if (!input.mission?.trim()) errors.mission = 'Misi perusahaan wajib diisi.';
  if (!input.address?.trim()) errors.address = 'Alamat kantor pusat wajib diisi.';
  if (!input.phone?.trim()) errors.phone = 'Nomor telepon wajib diisi.';
  if (!input.email?.trim() || !isValidEmail(input.email)) {
    errors.email = 'Email resmi perusahaan tidak valid.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateHotelInput(input: {
  name?: string;
  brand?: string;
  city?: string;
  shortDescription?: string;
  address?: string;
  image?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.name?.trim() || input.name.trim().length < 3) {
    errors.name = 'Nama unit hotel minimal 3 karakter.';
  }
  if (!input.brand?.trim()) errors.brand = 'Merek hotel wajib dipilih.';
  if (!input.city?.trim()) errors.city = 'Kota/lokasi hotel wajib diisi.';
  if (!input.shortDescription?.trim() || input.shortDescription.trim().length < 10) {
    errors.shortDescription = 'Deskripsi singkat minimal 10 karakter.';
  }
  if (!input.address?.trim()) errors.address = 'Alamat hotel wajib diisi.';
  if (!input.image?.trim()) errors.image = 'Foto unit hotel wajib dipilih atau diunggah.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateServiceInput(input: {
  hotelId?: number | string;
  title?: string;
  category?: string;
  capacityPax?: number | string;
  priceStart?: number | string;
  summary?: string;
  description?: string;
  image?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  const hotelIdNum = Number(input.hotelId);
  if (!hotelIdNum || Number.isNaN(hotelIdNum)) {
    errors.hotelId = 'Unit hotel terkait wajib dipilih.';
  }
  if (!input.title?.trim() || input.title.trim().length < 3) {
    errors.title = 'Nama paket atau venue minimal 3 karakter.';
  }
  if (!input.category?.trim()) {
    errors.category = 'Kategori layanan wajib dipilih.';
  }
  const pax = Number(input.capacityPax);
  if (!pax || Number.isNaN(pax) || pax < 1) {
    errors.capacityPax = 'Kapasitas peserta minimal 1 pax.';
  }
  const price = Number(input.priceStart);
  if (Number.isNaN(price) || price < 0) {
    errors.priceStart = 'Harga mulai harus berupa angka valid.';
  }
  if (!input.summary?.trim() || input.summary.trim().length < 10) {
    errors.summary = 'Ringkasan paket minimal 10 karakter.';
  }
  if (!input.description?.trim() || input.description.trim().length < 20) {
    errors.description = 'Deskripsi lengkap minimal 20 karakter.';
  }
  if (!input.image?.trim()) {
    errors.image = 'Gambar layanan wajib dipilih atau diunggah.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateArticleInput(input: {
  title?: string;
  category?: string;
  author?: string;
  summary?: string;
  content?: string;
  publishedAt?: string;
  image?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.title?.trim() || input.title.trim().length < 5) {
    errors.title = 'Judul artikel minimal 5 karakter.';
  }
  if (!input.category?.trim()) errors.category = 'Kategori artikel wajib dipilih.';
  if (!input.author?.trim()) errors.author = 'Nama penulis wajib diisi.';
  if (!input.summary?.trim() || input.summary.trim().length < 15) {
    errors.summary = 'Ringkasan artikel minimal 15 karakter.';
  }
  if (!input.content?.trim() || input.content.trim().length < 30) {
    errors.content = 'Isi berita/artikel minimal 30 karakter.';
  }
  if (!input.publishedAt?.trim()) errors.publishedAt = 'Tanggal terbit wajib diisi.';
  if (!input.image?.trim()) errors.image = 'Gambar sampul artikel wajib dipilih atau diunggah.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateGalleryInput(input: {
  title?: string;
  category?: string;
  caption?: string;
  image?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.title?.trim() || input.title.trim().length < 3) {
    errors.title = 'Judul foto galeri minimal 3 karakter.';
  }
  if (!input.category?.trim()) errors.category = 'Kategori galeri wajib dipilih.';
  if (!input.caption?.trim() || input.caption.trim().length < 8) {
    errors.caption = 'Keterangan foto minimal 8 karakter.';
  }
  if (!input.image?.trim()) errors.image = 'File gambar galeri wajib dipilih atau diunggah.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactInput(input: {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}): ValidationResult {
  const errors: ValidationErrors = {};
  if (!input.fullName?.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Nama lengkap wajib diisi.';
  }
  if (!input.email?.trim() || !isValidEmail(input.email)) {
    errors.email = 'Alamat email tidak valid.';
  }
  if (!input.phone?.trim() || input.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Nomor telepon / WhatsApp minimal 8 digit.';
  }
  if (!input.subject?.trim()) {
    errors.subject = 'Subjek atau pilihan hotel wajib dipilih.';
  }
  if (!input.message?.trim() || input.message.trim().length < 10) {
    errors.message = 'Detail pesan atau acara minimal 10 karakter.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
