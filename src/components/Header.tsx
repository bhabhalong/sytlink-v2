import React, { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold">S</div>
        <span className="font-semibold text-lg">Sytlink</span>
      </div>

      <nav className="hidden md:flex gap-6 items-center text-sm">
        <a className="hover:underline" href="#features">Services</a>
        <a className="hover:underline" href="#pricing">Pricing</a>
        <a className="hover:underline" href="#contact">Contact</a>
        <a className="rounded-md px-4 py-2 bg-sky-600 text-white text-sm" href="#contact">Get started</a>
      </nav>

      <div className="md:hidden">
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-2 rounded-md border">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute left-0 right-0 top-20 bg-white shadow-md p-4 md:hidden">
          <a className="block py-2" href="#features" onClick={() => setOpen(false)}>Services</a>
          <a className="block py-2" href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
          <a className="block py-2" href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a className="block py-2 rounded-md bg-sky-600 text-white text-center" href="#contact" onClick={() => setOpen(false)}>Get started</a>
        </div>
      )}
    </header>
  );
}
