import React from 'react'

const plans = [
  { name: 'Avaliação', price: 'R$ 99', features: ['Consulta completa', 'Plano de tratamento', 'Raio-X digital'] },
  { name: 'Clareamento', price: 'R$ 799', features: ['2 sessões consultório', 'Kit manutenção', 'Retorno incluso'] },
  { name: 'Ortodontia', price: 'R$ 149/mês', features: ['Mensalidade', 'Manutenções', 'Aparelho convencional'] },
]

export default function Pricing({ onBook }){
  return (
    <section id="precos" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Planos e valores</h2>
          <p className="mt-3 text-slate-600">Transparência e opções que cabem no seu bolso.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className="card p-6 flex flex-col">
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <div className="text-3xl font-bold mt-2">{p.price}</div>
              <ul className="mt-4 flex-1 space-y-2 text-slate-600">
                {p.features.map((f, idx) => <li key={idx}>• {f}</li>)}
              </ul>
              <button onClick={onBook} className="mt-6 rounded-xl bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">
                Agendar
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
