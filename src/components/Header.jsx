import { useState, useEffect } from 'react'
import IconoWhatsApp from './IconoWhatsApp'
import { waLink } from '../data/contacto'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

const mensajeWhatsApp = 'Hola, vi la web de Bushido IT y quería hacerles una consulta.'

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [scrolleado, setScrolleado] = useState(false)

  useEffect(() => {
    const alScrollear = () => setScrolleado(window.scrollY > 10)
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-crema/95 backdrop-blur-sm border-b transition-colors duration-300 ${
        scrolleado || menuAbierto ? 'border-crema-borde' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <a href="#inicio" onClick={cerrarMenu} className="shrink-0">
          <img
            src="/logo-header.png"
            alt="Bushido IT, inicio"
            width="500"
            height="128"
            className="h-9 w-auto md:h-10"
          />
        </a>

        <nav aria-label="Secciones" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] text-navy-suave transition-colors hover:text-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(mensajeWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-3.5 py-2 text-sm font-medium text-crema transition-colors hover:bg-navy-claro"
          >
            <IconoWhatsApp className="h-4 w-4" />
            <span className="lg:hidden">WhatsApp</span>
            <span className="hidden lg:inline">Escribinos por WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-celular"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            className="-mr-2 p-2 text-navy md:hidden"
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <span className={`block h-px bg-current transition-transform duration-200 ${menuAbierto ? 'translate-y-[6px] rotate-45' : ''}`} />
              <span className={`block h-px bg-current transition-opacity duration-200 ${menuAbierto ? 'opacity-0' : ''}`} />
              <span className={`block h-px bg-current transition-transform duration-200 ${menuAbierto ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav id="menu-celular" aria-label="Secciones" className="border-t border-crema-borde md:hidden">
          <ul className="px-5 py-2">
            {links.map((link) => (
              <li key={link.href} className="border-b border-crema-borde last:border-b-0">
                <a href={link.href} onClick={cerrarMenu} className="block py-3.5 text-base text-navy">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
