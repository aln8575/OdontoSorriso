import React from 'react'

const qs = [
  { q: 'Atendem convênios?', a: 'Sim, trabalhamos com diversos planos. Consulte nossa recepção para confirmar o seu.' },
  { q: 'Clareamento dói?', a: 'Nossa técnica reduz bastante a sensibilidade. Avaliamos caso a caso.' },
  { q: 'Fazem urgências?', a: 'Sim, encaixamos horários para urgências odontológicas.' },
  { q: 'Parcelam tratamentos?', a: 'Oferecemos opções de parcelamento e condições especiais.' },
]

export default function FAQ(){
  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Dúvidas frequentes</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {qs.map((item, i) => (
            <details key={i} className="card p-5">
              <summary className="font-medium cursor-pointer">{item.q}</summary>
              <p className="mt-2 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
