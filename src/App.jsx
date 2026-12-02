import Header from './components/Header'
import Home from './components/Home'
import Servicios from './components/Servicios'
// Trabajos queda guardado para más adelante (src/components/Trabajos.jsx y src/data/trabajos.js).
// Para volver a mostrarlo: importarlo acá, sumar <Trabajos /> después de <Servicios /> y
// agregar el link { label: 'Trabajos', href: '#trabajos' } en Header.jsx.
import Nosotros from './components/Nosotros'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppFlotante from './components/WhatsAppFlotante'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Servicios />
        <Nosotros />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
