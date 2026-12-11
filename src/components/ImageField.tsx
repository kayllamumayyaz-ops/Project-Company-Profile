import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { FolderOpen, Upload, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { adminFetch } from '../lib/authClient';

interface ImageFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  error?: string;
}

export function ImageField({
  id,
  label,
  value,
  onChange,
  error,
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [libraryImages, setLibraryImages] = useState<string[]>([]);

  useEffect(() => {
    if (!pickerOpen) return;
    adminFetch('/api/admin/images')
      .then((res) => (res.ok ? res.json() : { images: [] }))
      .then((data) => setLibraryImages(data.images || []))
      .catch(() => setLibraryImages([]));
  }, [pickerOpen]);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await adminFetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadErr(data.message || 'Gagal mengunggah gambar.');
        return;
      }
      onChange(data.url);
    } catch {
      setUploadErr('Gagal mengunggah file gambar.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
      >
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-28 h-20 rounded border border-slate-200 overflow-hidden bg-slate-50 shrink-0">
          <SafeImage
            src={value}
            alt={label}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/..."
            className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              onChange={handleFileChange}
              className="hidden"
              id={`${id}-file`}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded hover:bg-slate-800 disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Mengunggah...' : 'Upload Gambar'}</span>
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 text-slate-700 rounded hover:bg-slate-50"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Pilih dari /images</span>
            </button>
          </div>

          {uploadErr && <p className="text-xs text-red-600">{uploadErr}</p>}
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>

      {pickerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pilih Gambar Lokal"
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setPickerOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-3xl w-full max-h-[80vh] flex flex-col border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Pustaka Gambar Lokal (/public/images)
              </h3>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Tutup pustaka gambar"
                className="w-8 h-8 rounded hover:bg-slate-100 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 gap-3">
              {libraryImages.map((imgUrl) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => {
                    onChange(imgUrl);
                    setPickerOpen(false);
                  }}
                  className={`text-left border rounded-md overflow-hidden hover:border-slate-900 transition-colors ${
                    value === imgUrl
                      ? 'border-slate-900 ring-2 ring-slate-900'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="aspect-[4/3] bg-slate-100">
                    <SafeImage
                      src={imgUrl}
                      alt={imgUrl}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="px-2 py-1.5 text-[11px] font-mono text-slate-600 truncate">
                    {imgUrl.replace('/images/', '')}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
