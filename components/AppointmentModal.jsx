import React from 'react'

export default function AppointmentModal({ open, onClose }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4" onClick={onClose}>
      <div className="card p-6 max-w-md w-full" onClick={(e)=>e.stopPropagation()}>
        <h3 className="text-xl font-semibold">Agendar avaliação</h3>
        <p className="text-slate-600 mt-1 text-sm">Preencha seus dados e entraremos em contato.</p>
        <form className="mt-4 space-y-3" onSubmit={(e)=>e.preventDefault()}>
          <input placeholder="Nome" className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <input placeholder="Telefone" className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <input placeholder="E-mail" type="email" className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <button className="w-full rounded-xl bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">Solicitar</button>
        </form>
        <button className="mt-3 text-sm text-slate-600 underline" onClick={onClose}>Fechar</button>
      </div>
    </div>
  )
}
