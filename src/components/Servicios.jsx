import IconoWhatsApp from './IconoWhatsApp'
import { servicios } from '../data/servicios'
import { waLink } from '../data/contacto'

function Precio({ servicio }) {
  const { precio, sinPrecio, extras } = servicio

  if (!precio) {
    return <p className="text-base font-medium text-navy">{sinPrecio}</p>
  }

  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-navy-suave">{precio.etiqueta}</p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="font-serif text-4xl text-rojo">{precio.monto}</span>
        <span className="text-sm text-navy-suave">{precio.unidad}</span>
      </p>
      {extras && (
        <ul className="mt-2 space-y-1 text-sm text-navy-suave">
          {extras.map((extra) => (
            <li key={extra}>{extra}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function TarjetaServicio({ servicio }) {
  return (
    <article className="flex flex-col rounded-lg border border-crema-borde bg-crema-claro p-6 md:p-8">
      <span aria-hidden="true" className="h-px w-8 bg-rojo" />
      <h3 className="mt-4 font-serif text-3xl leading-tight text-navy">{servicio.titulo}</h3>
      <p className="mt-3 leading-relaxed text-navy-suave">{servicio.descripcion}</p>

      <div className="mt-6 border-t border-crema-borde pt-5">
        <Precio servicio={servicio} />
      </div>

      {servicio.link && (
        <a
          href={servicio.link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-medium text-navy underline decoration-rojo underline-offset-4 hover:decoration-2"
        >
          {servicio.link.texto} ↗
        </a>
      )}

      {servicio.nota && <p className="mt-4 text-sm italic text-navy-suave">{servicio.nota}</p>}

      {/* mt-auto empuja el botón al fondo para que quede alineado entre tarjetas */}
      <div className="mt-auto pt-6">
        <a
          href={waLink(servicio.mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-md border border-navy px-5 py-3 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-crema"
        >
          <IconoWhatsApp className="h-4 w-4" />
          Consultar por WhatsApp
        </a>
      </div>
    </article>
  )
}

export default function Servicios() {
  return (
    <section id="servicios" className="border-t border-crema-borde">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="flex items-center gap-3 text-sm text-navy-suave">
          <span aria-hidden="true" className="h-px w-8 bg-rojo" />
          Servicios
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">Qué hacemos</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-suave">
          Esto es a lo que nos dedicamos. Si lo que necesitás no está acá, preguntanos igual.
        </p>

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
          {servicios.map((servicio) => (
            <TarjetaServicio key={servicio.id} servicio={servicio} />
          ))}
        </div>
      </div>
    </section>
  )
}
