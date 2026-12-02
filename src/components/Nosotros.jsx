export default function Nosotros() {
  return (
    <section id="nosotros" className="border-t border-crema-borde">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[3fr_2fr] md:gap-16 md:px-8 md:py-24">
        <img
          src="/isotipo.png"
          alt=""
          width="320"
          height="320"
          loading="lazy"
          className="mx-auto w-28 opacity-20 md:order-last md:w-72"
        />

        <div>
          <p className="flex items-center gap-3 text-sm text-navy-suave">
            <span aria-hidden="true" className="h-px w-8 bg-rojo" />
            Nosotros
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
            Por qué Bushido
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-suave">
            Bushidō era el código de los samuráis. Significaba cumplir con la palabra, con honor y
            honestidad, algo que en muchos lugares se fue perdiendo. Esa es la idea detrás de Bushido
            IT: cumplir con lo que decimos y hacer bien el trabajo, aunque sea uno chico.
          </p>
        </div>
      </div>
    </section>
  )
}
