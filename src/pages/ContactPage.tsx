import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { CompanyProfile, HotelUnit } from '../types';
import { validateContactInput, type ValidationErrors } from '../lib/validation';
import { SafeImage } from '../components/SafeImage';

interface ContactPageProps {
  profile: CompanyProfile;
  hotels: HotelUnit[];
  initialSubject?: string;
}

export function ContactPage({
  profile,
  hotels,
  initialSubject = '',
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject || 'Pertanyaan Umum');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSuccessMsg('');
    setServerError('');

    const check = validateContactInput({
      fullName,
      email,
      phone,
      subject,
      message,
    });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        setServerError(data.message || 'Gagal mengirim pesan.');
        return;
      }
      setSuccessMsg(data.message);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('Pertanyaan Umum');
      setMessage('');
    } catch {
      setServerError('Terjadi kesalahan jaringan saat mengirim pesan.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative py-16 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src={profile.heroImage || '/images/parador-hero.jpg'}
          alt="Hubungi Parador Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/85"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            Get In Touch
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Hubungi Kami
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto">
            Tim reservasi dan MICE Specialist {profile.companyName} siap membantu segala kebutuhan ruang pertemuan, acara, dan penginapan Anda.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-1">
                Kantor Pusat
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                {profile.companyName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Silakan hubungi kami melalui saluran informasi di bawah ini atau kunjungi kantor pusat kami di kawasan Gading Serpong.
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Alamat Kantor
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {profile.address}
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Telepon &amp; WhatsApp
                </p>
                <p className="text-xs text-slate-600 mt-0.5 font-mono">
                  {profile.phone}
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Email Resmi
                </p>
                <p className="text-xs text-slate-600 mt-0.5">{profile.email}</p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Jam Operasional Layanan
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {profile.operatingHours}
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
              <h2 className="text-base font-bold uppercase tracking-wide text-slate-900 mb-1">
                Kirim Pesan / Permintaan Penawaran
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Isi formulir di bawah ini untuk pertanyaan umum, kerja sama, atau reservasi venue acara.
              </p>

              {successMsg && (
                <div
                  role="status"
                  className="mb-5 p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="mb-5 p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs"
                >
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Masukkan nama Anda"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Nomor Telepon / WA
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Subjek / Pilihan Hotel
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                    >
                      <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                      <option value="Penawaran Paket MICE">Penawaran Paket MICE</option>
                      {hotels.map((h) => (
                        <option key={h.id} value={h.name}>
                          {h.name}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="text-xs text-red-600 mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Pesan / Detail Acara
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan tanggal acara, perkiraan jumlah tamu, atau detail kebutuhan Anda..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-semibold uppercase tracking-wider bg-[#16181c] text-white rounded hover:bg-slate-800 transition-colors disabled:opacity-60"
                >
                  <span>{submitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
