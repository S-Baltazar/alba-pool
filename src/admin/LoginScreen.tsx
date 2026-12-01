import { useState } from 'react';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { DEMO_PASSWORD, DEMO_USER, login, type AdminSession } from './adminStore';

interface LoginScreenProps {
  onLoggedIn: (session: AdminSession) => void;
}

export default function LoginScreen({ onLoggedIn }: LoginScreenProps) {
  const [user, setUser] = useState(DEMO_USER);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const session = login(user, password);
    if (!session) {
      setError('Usuario o contraseña incorrectos.');
      return;
    }
    setError('');
    onLoggedIn(session);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-void)] px-4 py-12 text-[var(--text-primary)]">
      <div className="w-full max-w-md border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[0_0_40px_rgba(0,229,255,0.1)] sm:p-8">
        <div className="led-tube-cyan mb-6 w-full" aria-hidden="true" />

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[var(--led-cyan)]/40 bg-[var(--led-cyan)]/10 text-[var(--led-cyan)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.18em] text-[var(--led-cyan)] uppercase">
              ALBA POOL · ADMIN
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-xl font-bold uppercase">
              Panel de Control
            </h1>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Panel local para editar la carta, precios, horarios, WhatsApp y carrusel de
          calificaciones. Los cambios se guardan en este navegador.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              Usuario
            </label>
            <input
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              autoComplete="username"
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-void)] px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-[family-name:var(--font-mono)] text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-void)] px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-primary)] focus:border-[var(--led-cyan)] focus:outline-none"
            />
          </div>

          {error && (
            <p className="border border-[var(--led-red)]/50 bg-[var(--led-red)]/10 px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-red)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--led-cyan)] px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.12em] text-[var(--bg-void)] uppercase transition-all hover:bg-white"
          >
            <KeyRound className="h-4 w-4" />
            Ingresar al Panel
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            onClick={() => {
              setUser(DEMO_USER);
              setPassword(DEMO_PASSWORD);
            }}
            className="cursor-pointer font-[family-name:var(--font-mono)] text-[11px] text-[var(--led-green)] underline underline-offset-4 hover:text-white"
          >
            Autocompletar demo ({DEMO_USER} / {DEMO_PASSWORD})
          </button>

          <a
            href="./"
            className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al sitio
          </a>
        </div>
      </div>
    </div>
  );
}
