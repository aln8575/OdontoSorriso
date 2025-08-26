import React from 'react'

const people = [
  { name: 'Dra. Camila Souza', role: 'Ortodontista' },
  { name: 'Dr. Lucas Martins', role: 'Implantodontista' },
  { name: 'Dra. Aline Rocha', role: 'Endodontista' },
  { name: 'Dra. Tainá Lima', role: 'Clínico Geral' },
]

export default function Team(){
  return (
    <section id="equipe" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Nossa equipe</h2>
          <p className="mt-3 text-slate-600">Especialistas dedicados ao seu bem-estar.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {people.map((p, i) => (
            <article key={i} className="card p-6 text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-brand-200 to-brand-100 border border-slate-200" />
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="text-sm text-slate-600">{p.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
