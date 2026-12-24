import { useEffect, useRef, useState } from 'react';
import { Fingerprint } from 'lucide-react';
import { sanrioStickers } from '../../data/characters';

interface LetterScannerProps {
  onUnlock: () => void;
}

export function LetterScanner({ onUnlock }: LetterScannerProps) {
  const [scanning, setScanning] = useState(false);
  const [scanPct, setScanPct] = useState(0);
  const timerRef = useRef<number | undefined>(undefined);
  const finishTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
    };
  }, []);

  const startScan = () => {
    if (scanning) return;
    setScanning(true);
    setScanPct(0);
    let current = 0;

    timerRef.current = window.setInterval(() => {
      current += 14;
      if (current >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setScanPct(100);
        finishTimerRef.current = window.setTimeout(() => {
          setScanning(false);
          onUnlock();
        }, 200);
      } else {
        setScanPct(current);
      }
    }, 80);
  };

  return (
    <div className="surface-card relative mx-auto max-w-lg bg-[#fffaf5] p-8 text-center text-[#2b1820]">
      <div className="washi-tape mx-auto -mt-11 mb-6 h-6 w-36 rounded-sm" aria-hidden="true" />

      <img
        src={sanrioStickers.myMelodyPoet}
        alt="My Melody con libreta"
        className="mx-auto h-28 w-28 rounded-2xl border border-[#3a202a]/30 object-cover"
      />

      <h3 className="display-heading mt-4 font-display text-3xl font-semibold text-[#2b1820]">
        Verificador de ternura
      </h3>
      <p className="mt-1.5 text-sm text-[#5c3d47]">
        Toca la huellita para desplegar tu carta en papel de libreta rayada.
      </p>

      <div className="mt-6 flex flex-col items-center">
        <button
          onClick={startScan}
          aria-label="Escanear huella para abrir carta"
          className="relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border border-[#c93b68]/40 bg-[#ffdbe6] text-[#c93b68] shadow-md"
        >
          {scanning && (
            <span className="absolute inset-0 animate-ping rounded-full bg-pink-400/30" />
          )}
          <Fingerprint className="h-11 w-11" />
        </button>

        <p className="tabular-nums mt-3 text-xs font-semibold text-[#c93b68]">
          {scanning ? `Escaneando olor a fresas… ${scanPct}%` : 'Toca la huellita aquí'}
        </p>

        <button
          onClick={onUnlock}
          className="mt-4 cursor-pointer text-xs underline underline-offset-4 text-[#7e5a66] hover:text-[#2b1820]"
        >
          Abrir carta directamente
        </button>
      </div>
    </div>
  );
}
