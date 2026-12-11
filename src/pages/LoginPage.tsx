import { useState, type FormEvent } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { validateLoginInput, type ValidationErrors } from '../lib/validation';
import { setAdminToken } from '../lib/authClient';
import type { AdminUser } from '../types';

interface LoginPageProps {
  onSuccess: (user: AdminUser) => void;
  onNavigate: (path: string) => void;
}

export function LoginPage({ onSuccess, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError('');

    const check = validateLoginInput({ email, password });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        setServerError(data.message || 'Login gagal.');
        return;
      }
      if (data.token) {
        setAdminToken(data.token);
      }
      onSuccess(data.user);
    } catch {
      setServerError('Gagal menghubungi server autentikasi.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-sm p-8">
        <div className="mb-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Website Utama</span>
          </a>

          <div className="flex items-center gap-3 mb-2">
            <span className="w-9 h-9 rounded-md bg-[#16181c] text-white inline-flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Login Administrator
              </h1>
              <p className="text-xs text-slate-500">
                Parador Hotels &amp; Resorts Management
              </p>
            </div>
          </div>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Email Administrator
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@parador-hotels.com"
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Kata Sandi
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-sm font-semibold bg-[#16181c] text-white rounded-md hover:bg-slate-800 transition-colors disabled:opacity-60"
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200 text-xs text-slate-500">
          <p className="font-semibold text-slate-700 mb-1">
            Akun Default Administrator:
          </p>
          <p className="font-mono">Email: admin@parador-hotels.com</p>
          <p className="font-mono">Password: admin123</p>
        </div>
      </div>
    </div>
  );
}
