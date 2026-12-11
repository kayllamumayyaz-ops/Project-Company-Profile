import test from 'node:test';
import assert from 'node:assert/strict';
import {
  slugify,
  formatRupiah,
  validateLoginInput,
  validateServiceInput,
  validateArticleInput,
  validateContactInput,
} from './validation';

test('slugify formats titles cleanly', () => {
  assert.equal(slugify('Atria Hotel Gading Serpong!'), 'atria-hotel-gading-serpong');
  assert.equal(slugify('  Half Day   Meeting Package '), 'half-day-meeting-package');
});

test('formatRupiah formats Indonesian currency without decimals', () => {
  const formatted = formatRupiah(450000);
  assert.match(formatted, /450\.000/);
});

test('validateLoginInput rejects empty/invalid credentials and accepts valid ones', () => {
  const bad = validateLoginInput({ email: 'not-an-email', password: '123' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.password);

  const good = validateLoginInput({ email: 'admin@parador-hotels.com', password: 'admin123' });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('validateServiceInput catches missing hotel, negative price, and short description', () => {
  const bad = validateServiceInput({
    hotelId: '',
    title: 'AB',
    category: '',
    capacityPax: 0,
    priceStart: -5000,
    summary: 'Pendek',
    description: 'Terlalu pendek',
    image: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.hotelId);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.capacityPax);
  assert.ok(bad.errors.priceStart);
  assert.ok(bad.errors.image);

  const good = validateServiceInput({
    hotelId: 2,
    title: 'Half Day Meeting Package',
    category: 'Paket Rapat',
    capacityPax: 120,
    priceStart: 425000,
    summary: 'Paket rapat setengah hari dengan coffee break dan proyektor HD.',
    description: 'Paket rapat profesional setengah hari lengkap dengan coffee break, makan siang, serta perlengkapan audio-visual berstandar hotel bintang 4.',
    image: '/images/pkg-meeting-room.jpg',
  });
  assert.equal(good.valid, true);
});

test('validateArticleInput enforces required article fields', () => {
  const bad = validateArticleInput({ title: 'Hi', summary: 'x', content: 'y' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.title);
  assert.ok(bad.errors.category);
  assert.ok(bad.errors.content);
});

test('validateContactInput validates Indonesian phone and email', () => {
  const bad = validateContactInput({
    fullName: '',
    email: 'wrong',
    phone: '123',
    subject: '',
    message: 'halo',
  });
  assert.equal(bad.valid, false);
  assert.equal(Object.keys(bad.errors).length, 5);

  const good = validateContactInput({
    fullName: 'Budi Santoso',
    email: 'budi@perusahaan.co.id',
    phone: '081234567890',
    subject: 'Atria Hotel Gading Serpong',
    message: 'Mohon penawaran paket rapat full day untuk 80 peserta bulan depan.',
  });
  assert.equal(good.valid, true);
});
