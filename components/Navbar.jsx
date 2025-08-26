import React from 'react'

const links = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#precos', label: 'Planos' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contato', label: 'Contato' },
]

export default function Navbar({ onBook }){
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src="/favicon.svg" className="w-8 h-8" alt="Odonto Sorriso" />
          <span className="font-semibold text-slate-800">Odonto Sorriso</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="hover:text-brand-700">{l.label}</a>
          ))}
          <button onClick={onBook} className="ml-2 rounded-xl bg-brand-600 text-white px-4 py-2 hover:bg-brand-700 shadow-soft">
            Agendar
          </button>
        </nav>
        <details className="md:hidden">
          <summary className="cursor-pointer px-3 py-1 rounded-lg border border-slate-300">Menu</summary>
          <div className="mt-2 bg-white rounded-xl shadow-soft p-3">
            {links.map(l => (
              <a key={l.href} href={l.href} className="block py-1">{l.label}</a>
            ))}
            <button onClick={onBook} className="mt-2 w-full rounded-xl bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">
              Agendar
            </button>
          </div>
        </details>
      </div>
    </header>
  )
}
