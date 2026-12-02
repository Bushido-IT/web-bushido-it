import IconoWhatsApp from './IconoWhatsApp'
import { waLink } from '../data/contacto'

const mensajeWhatsApp = 'Hola, vi la web de Bushido IT y quería hacerles una consulta.'

const datos = ['Formación UTN', 'Dando capacitaciones desde 2017', 'Paraná, Entre Ríos']

export default function Home() {
  return (
    <section id="inicio" className="pt-16 md:pt-[72px]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-24">
        <p className="flex items-center gap-3 text-sm text-navy-suave">
          <span aria-hidden="true" className="h-px w-8 bg-rojo" />
          Paraná y alrededores
        </p>

        <h1 className="mt-5 max-w-4xl font-serif text-[2.75rem] leading-[1.05] tracking-tight text-navy sm:text-6xl md:text-7xl">
          Te damos una mano con la <em className="text-rojo">tecnología</em>, en tu negocio o en tu casa.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-suave">
          Armamos páginas web y sistemas para negocios, arreglamos y ponemos a punto computadoras
          y notebooks, y damos talleres. Si no sabés bien qué necesitás, escribinos y lo charlamos.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink(mensajeWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-navy px-6 py-3.5 text-base font-medium text-crema transition-colors hover:bg-navy-claro"
          >
            <IconoWhatsApp className="h-5 w-5" />
            Escribinos por WhatsApp
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center rounded-md border border-navy/30 px-6 py-3.5 text-base font-medium text-navy transition-colors hover:border-navy hover:bg-navy/5"
          >
            Ver servicios
          </a>
        </div>

        <ul className="mt-14 flex flex-col gap-3 border-t border-crema-borde pt-6 text-sm text-navy-suave sm:flex-row sm:gap-0 md:mt-20">
          {datos.map((dato) => (
            <li
              key={dato}
              className="flex items-center gap-3 sm:border-l sm:border-crema-borde sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-rojo sm:hidden" />
              {dato}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
