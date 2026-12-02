import { EMAIL, INSTAGRAM_URL, INSTAGRAM_USUARIO, UBICACION } from '../data/contacto'

const estiloLink = 'underline decoration-crema-borde underline-offset-4 hover:text-navy hover:decoration-rojo'

export default function Footer() {
  return (
    // pb-24 en celular: deja lugar para que el botón flotante no tape la última línea
    <footer className="border-t border-crema-borde pb-24 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-navy-suave md:flex-row md:items-center md:gap-8 md:px-8">
        <img src="/isotipo.png" alt="Bushido IT" width="320" height="320" loading="lazy" className="h-8 w-8" />

        <ul className="flex flex-col gap-2 md:flex-row md:gap-8">
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={estiloLink}>
              Instagram {INSTAGRAM_USUARIO}
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className={estiloLink}>
              {EMAIL}
            </a>
          </li>
          <li>{UBICACION}</li>
        </ul>

        <p className="md:ml-auto">© {new Date().getFullYear()} Bushido IT</p>
      </div>
    </footer>
  )
}
