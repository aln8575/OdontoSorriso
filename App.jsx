import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Team from './components/Team.jsx'
import Testimonials from './components/Testimonials.jsx'
import Pricing from './components/Pricing.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import AppointmentModal from './components/AppointmentModal.jsx'

export default function App(){
  const [open, setOpen] = useState(false)
  return (
    <>
      <Navbar onBook={() => setOpen(true)} />
      <main>
        <Hero onBook={() => setOpen(true)} />
        <Services />
        <About />
        <Team />
        <Testimonials />
        <Pricing onBook={() => setOpen(true)} />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab phone="+5585999999999" />
      <AppointmentModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
