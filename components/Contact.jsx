import React from 'react'

export default function Contact(){
  return (
    <section id="contato" className="py-20">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Contato</h2>
          <p className="mt-4 text-slate-600">Fale com a nossa equipe para agendar ou tirar dúvidas.</p>
          <ul className="mt-6 space-y-2 text-slate-700">
            <li>📍 Av. Exemplo, 123 - Fortaleza, CE</li>
            <li>📞 (85) 3333-0000</li>
            <li>✉️ contato@odontosorriso.com</li>
            <li>🕒 Seg a Sex — 8h às 18h</li>
          </ul>
          <div className="mt-6 rounded-2xl overflow-hidden border border-slate-200">
            <div className="aspect-video bg-gradient-to-br from-brand-50 to-white grid place-items-center text-slate-500">Mapa / Foto</div>
          </div>
        </div>
        <form className="card p-6 space-y-4" onSubmit={(e)=>e.preventDefault()}>
          <div>
            <label className="block text-sm mb-1">Nome</label>
            <input required className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Telefone</label>
              <input className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300" />
            </div>
            <div>
              <label className="block text-sm mb-1">E-mail</label>
              <input type="email" className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300" />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Mensagem</label>
            <textarea rows="4" className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-300"></textarea>
          </div>
          <button className="rounded-xl bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">Enviar</button>
        </form>
      </div>
    </section>
  )
}
