import IconoWhatsApp from './IconoWhatsApp'
import { waLink } from '../data/contacto'

const mensajeWhatsApp = 'Hola, vi la web de Bushido IT y quería hacerles una consulta.'

// Botón redondo fijo abajo a la derecha. Solo en celular (en escritorio está el del header).
export default function WhatsAppFlotante() {
  return (
    <a
      href={waLink(mensajeWhatsApp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-crema shadow-lg shadow-navy/30 ring-1 ring-crema/20 md:hidden"
    >
      <IconoWhatsApp className="h-7 w-7" />
    </a>
  )
}
