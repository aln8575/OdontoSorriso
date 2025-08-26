import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <div className="flex items-center gap-2">
            <img src="/favicon.svg" className="w-7 h-7" alt="Odonto Sorriso"/>
            <span className="font-semibold">Odonto Sorriso</span>
          </div>
          <p className="text-sm text-slate-600 mt-3">Sorrisos saudáveis, atendimentos memoráveis.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Serviços</h4>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>Clareamento</li>
            <li>Ortodontia</li>
            <li>Implantes</li>
            <li>Endodontia</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Clínica</h4>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>Sobre</li>
            <li>Equipe</li>
            <li>Blog</li>
            <li>Contato</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Social</h4>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>Instagram</li>
            <li>WhatsApp</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-200">
        © {new Date().getFullYear()} Odonto Sorriso. Todos os direitos reservados.
      </div>
    </footer>
  )
}
