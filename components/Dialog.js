'use client';
import { useEffect, useRef } from 'react';

// Native <dialog> wrapper: focus trap, Esc and backdrop click close it, scroll is locked while open.
export default function Dialog({ open, onClose, label, className = '', children }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add('dlg-open');
    }
    if (!open && d.open) d.close();
    if (!open) document.documentElement.classList.remove('dlg-open');
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`dlg ${className}`}
      aria-label={label}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <button type="button" className="dlg__close" onClick={onClose} aria-label="Cerrar">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      {open && children}
    </dialog>
  );
}
