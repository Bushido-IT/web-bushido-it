import { trabajos } from '../data/trabajos'

// Con más de esta cantidad, la lista pasa a carrusel horizontal.
const MAXIMO_EN_GRILLA = 3

function TarjetaTrabajo({ trabajo }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-crema-borde bg-crema-claro">
      {trabajo.imagen ? (
        <img
          src={trabajo.imagen}
          alt={trabajo.alt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-crema-borde/40 text-sm text-navy-suave">
          [COMPLETAR] imagen
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-serif text-2xl leading-tight text-navy">{trabajo.titulo}</h3>
        <p className="mt-2 leading-relaxed text-navy-suave">{trabajo.descripcion}</p>

        {trabajo.link && (
          <a
            href={trabajo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-block pt-4 text-sm font-medium text-navy underline decoration-rojo underline-offset-4 hover:decoration-2"
          >
            Ver el trabajo ↗
          </a>
        )}
      </div>
    </article>
  )
}

export default function Trabajos() {
  if (trabajos.length === 0) return null

  const enCarrusel = trabajos.length > MAXIMO_EN_GRILLA

  return (
    <section id="trabajos" className="border-t border-crema-borde">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="flex items-center gap-3 text-sm text-navy-suave">
          <span aria-hidden="true" className="h-px w-8 bg-rojo" />
          Trabajos
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
          Algunas cosas que hicimos
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-suave">
          Acá vamos subiendo trabajos que terminamos, para que veas de qué se trata antes de escribirnos.
        </p>

        {enCarrusel ? (
          <>
            <ul
              tabIndex={0}
              aria-label="Trabajos, deslizá para ver más"
              className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:-mx-8 md:mt-14 md:scroll-px-8 md:px-8"
            >
              {trabajos.map((trabajo) => (
                <li
                  key={trabajo.titulo}
                  className="w-[82%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]"
                >
                  <TarjetaTrabajo trabajo={trabajo} />
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-navy-suave">Deslizá para ver más →</p>
          </>
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {trabajos.map((trabajo) => (
              <li key={trabajo.titulo}>
                <TarjetaTrabajo trabajo={trabajo} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
