import { useRef, useState } from 'react';
import { Check, Image as ImageIcon, Upload, X } from 'lucide-react';
import * as store from './adminStore';

interface ImagePickerProps {
  label?: string;
  value: string;
  onChange: (nextUrl: string) => void;
}

export default function ImagePicker({ label = 'Imagen', value, onChange }: ImagePickerProps) {
  const [open, setOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [media, setMedia] = useState(() => store.getMedia());
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const dataUrl = await store.fileToDataUrl(file);
      const item: store.MediaItem = {
        id: store.makeId('img'),
        name: file.name.replace(/\.[^.]+$/, ''),
        src: dataUrl,
        createdAt: new Date().toISOString(),
      };
      store.addMedia(item);
      setMedia(store.getMedia());
      onChange(dataUrl);
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo subir la imagen.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
        {label}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <div className="h-16 w-24 shrink-0 overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-void)]">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
              <ImageIcon className="h-5 w-5" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/mesas.jpg o URL"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-void)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMedia(store.getMedia());
                setOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--led-cyan)]/60 bg-[var(--led-cyan)]/10 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--led-cyan)] uppercase hover:bg-[var(--led-cyan)] hover:text-[var(--bg-void)]"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Elegir de galería
            </button>

            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-void)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-primary)] uppercase hover:border-[var(--led-green)] hover:text-[var(--led-green)]"
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? 'Subiendo…' : 'Subir archivo'}
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </div>
          {error && <p className="text-[11px] text-[var(--led-red)]">{error}</p>}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Seleccionar imagen"
        >
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col border border-[var(--border-strong)] bg-[var(--bg-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold uppercase">
                Seleccionar Imagen
              </h3>
              <button
                type="button"
                aria-label="Cerrar selector"
                onClick={() => setOpen(false)}
                className="cursor-pointer p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {media.length > 0 && (
                <div>
                  <p className="mb-3 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--led-green)] uppercase">
                    IMÁGENES SUBIDAS ({media.length})
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {media.map((item) => {
                      const selected = value === item.src;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onChange(item.src);
                            setOpen(false);
                          }}
                          className={`group relative cursor-pointer overflow-hidden border text-left ${
                            selected
                              ? 'border-[var(--led-cyan)] ring-1 ring-[var(--led-cyan)]'
                              : 'border-[var(--border-hairline)] hover:border-[var(--led-cyan)]/60'
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.name}
                            className="aspect-[16/10] w-full object-cover"
                          />
                          <div className="flex items-center justify-between gap-2 bg-[var(--bg-void)] px-2.5 py-1.5">
                            <span className="truncate font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-primary)]">
                              {item.name}
                            </span>
                            {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--led-cyan)]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-3 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--led-cyan)] uppercase">
                  FOTOS ORIGINALES DEL SALÓN ({store.BUILTIN_IMAGES.length})
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {store.BUILTIN_IMAGES.map((item) => {
                    const selected = value === item.src;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onChange(item.src);
                          setOpen(false);
                        }}
                        className={`group relative cursor-pointer overflow-hidden border text-left ${
                          selected
                            ? 'border-[var(--led-cyan)] ring-1 ring-[var(--led-cyan)]'
                            : 'border-[var(--border-hairline)] hover:border-[var(--led-cyan)]/60'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.name}
                          className="aspect-[16/10] w-full object-cover"
                        />
                        <div className="flex items-center justify-between gap-2 bg-[var(--bg-void)] px-2.5 py-1.5">
                          <span className="truncate font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-primary)]">
                            {item.name}
                          </span>
                          {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--led-cyan)]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
