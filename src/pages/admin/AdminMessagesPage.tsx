import { useEffect, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import type { ContactMessage } from '../../types';
import { adminFetch } from '../../lib/authClient';

interface AdminMessagesPageProps {
  onDataChanged: () => void;
}

export function AdminMessagesPage({ onDataChanged }: AdminMessagesPageProps) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [toast, setToast] = useState('');

  async function loadMessages() {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/messages');
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function updateStatus(id: number, status: ContactMessage['status']) {
    const res = await adminFetch(`/api/admin/messages/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setToast('Status pesan diperbarui.');
      await loadMessages();
      onDataChanged();
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await adminFetch(`/api/admin/messages/${deleteTarget.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setToast(`Pesan dari ${deleteTarget.fullName} dihapus.`);
      setDeleteTarget(null);
      await loadMessages();
      onDataChanged();
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">
          Pesan &amp; Permintaan Penawaran
        </h2>
        <p className="text-xs text-slate-500">
          Daftar pesan masuk dari formulir Contact Us pada website publik.
        </p>
      </div>

      {toast && (
        <div
          role="status"
          className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between"
        >
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} aria-label="Tutup notifikasi">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="space-y-3">
        {loading ? (
          <div className="h-32 bg-white border border-slate-200 rounded-lg animate-pulse" />
        ) : messages.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-xs text-slate-500">
            Belum ada pesan masuk.
          </div>
        ) : (
          messages.map((msg) => (
            <article
              key={msg.id}
              className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">
                    {msg.fullName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{msg.email}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{msg.phone}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      msg.status === 'unread'
                        ? 'text-amber-700 font-semibold'
                        : msg.status === 'replied'
                          ? 'text-emerald-700 font-semibold'
                          : 'text-slate-600'
                    }
                  >
                    {msg.status === 'unread'
                      ? 'Belum Dibaca'
                      : msg.status === 'replied'
                        ? 'Sudah Dibalas'
                        : 'Sudah Dibaca'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  Subjek: {msg.subject}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {msg.status === 'unread' && (
                  <button
                    type="button"
                    onClick={() => updateStatus(msg.id, 'read')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded hover:bg-slate-50"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Tandai Dibaca</span>
                  </button>
                )}
                {msg.status !== 'replied' && (
                  <button
                    type="button"
                    onClick={() => updateStatus(msg.id, 'replied')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded hover:bg-slate-800"
                  >
                    <span>Tandai Dibalas</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteTarget(msg)}
                  aria-label={`Hapus pesan ${msg.fullName}`}
                  className="p-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Pesan"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Hapus Pesan?
            </h3>
            <p className="text-xs text-slate-600 mb-5">
              Anda yakin ingin menghapus pesan dari{' '}
              <strong>{deleteTarget.fullName}</strong>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 rounded"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded hover:bg-red-700"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
