'use client';
import { createContext, useContext, useState, useCallback } from 'react';

// Shared booking state: §3 and §4 pre-fill the §7 enquiry form, and §3 can highlight a §4 row.
const Ctx = createContext(null);

export function BookingProvider({ children }) {
  const [sel, setSel] = useState({ feeId: '', date: '', room: '' });
  const [highlight, setHighlight] = useState('');

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const book = useCallback((next) => {
    setSel((s) => ({ ...s, ...next }));
    go('contacto');
  }, []);

  const showFees = useCallback((feeId) => {
    setHighlight(feeId);
    go('fechas');
  }, []);

  return <Ctx.Provider value={{ sel, setSel, book, highlight, setHighlight, showFees }}>{children}</Ctx.Provider>;
}

export const useBooking = () => useContext(Ctx);
