import { useEffect, useState } from 'react';

export interface BuenosAiresStatus {
  isOpen: boolean;
  label: string;
  shortLabel: string;
  timeString: string;
}

function computeBuenosAiresStatus(): BuenosAiresStatus {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const hour = Number.parseInt(hourPart, 10);
  const timeString = `${hourPart}:${minutePart}`;

  // Open daily from 14:00 through 07:59 (closes at 08:00)
  const isOpen = hour >= 14 || hour < 8;

  return {
    isOpen,
    timeString,
    label: isOpen
      ? 'ABIERTO AHORA · HASTA LAS 08:00 · ORDEN DE LLEGADA'
      : 'ABRE HOY A LAS 14:00 · ORDEN DE LLEGADA',
    shortLabel: isOpen ? 'ABIERTO · HASTA 08:00' : 'ABRE 14:00 HS',
  };
}

export function useBuenosAiresStatus(): BuenosAiresStatus {
  const [status, setStatus] = useState<BuenosAiresStatus>(() => computeBuenosAiresStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(computeBuenosAiresStatus());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
