import { useState } from 'react'
import emailjs from '@emailjs/browser'
import IconoWhatsApp from './IconoWhatsApp'
import { waLink, WHATSAPP_VISIBLE } from '../data/contacto'

const EMAILJS_SERVICE_ID  = 'service_tc0o6y9'
const EMAILJS_TEMPLATE_ID = 'template_1z96x6q'
const EMAILJS_PUBLIC_KEY  = '3QfnfnSlaRBJGYFvW'

const mensajeWhatsApp = 'Hola, quería hacerles una consulta.'

const estiloCampo =
  'w-full rounded-md border border-crema-borde bg-crema-claro px-4 py-3 text-base text-navy placeholder:text-navy-suave/60 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', mensaje: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        nombre:    form.nombre,
        email:     form.email,
        telefono:  form.telefono || 'No indicado',
        mensaje:   form.mensaje,
      },
      EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        setStatus('sent')
        setForm({ nombre: '', email: '', telefono: '', mensaje: '' })
        setTimeout(() => setStatus('idle'), 5000)
      })
      .catch(() => {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 5000)
      })
  }

  return (
    <section id="contacto" className="border-t border-crema-borde">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="flex items-center gap-3 text-sm text-navy-suave">
          <span aria-hidden="true" className="h-px w-8 bg-rojo" />
          Contacto
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
          Si llegaste hasta acá, escribinos.
        </h2>

        {/* WhatsApp primero y bien grande */}
        <div className="mt-10 rounded-lg bg-navy p-7 text-crema md:mt-14 md:p-12">
          <p className="flex items-center gap-3 text-sm text-crema/70">
            <span aria-hidden="true" className="h-0.5 w-8 bg-rojo" />
            La forma más rápida es WhatsApp
          </p>
          <p className="mt-4 font-serif text-5xl leading-none md:text-7xl">{WHATSAPP_VISIBLE}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-crema/80">
            Contanos qué necesitás y te respondemos por ahí.
          </p>
          <a
            href={waLink(mensajeWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-crema px-7 py-4 text-base font-medium text-navy transition-colors hover:bg-white sm:w-auto"
          >
            <IconoWhatsApp className="h-5 w-5" />
            Escribinos por WhatsApp
          </a>
        </div>

        {/* Formulario, como segunda opción, centrado */}
        <div className="mx-auto mt-16 max-w-[640px] md:mt-20">
          <h3 className="font-serif text-3xl leading-tight text-navy">¿Preferís dejarnos un mensaje?</h3>
          <p className="mt-2 leading-relaxed text-navy-suave">
            Completá esto y te respondemos por mail o por teléfono.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contacto-nombre" className="mb-2 block text-sm text-navy">
                  Nombre *
                </label>
                <input
                  id="contacto-nombre"
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  className={estiloCampo}
                />
              </div>
              <div>
                <label htmlFor="contacto-telefono" className="mb-2 block text-sm text-navy">
                  Teléfono
                </label>
                <input
                  id="contacto-telefono"
                  type="tel"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="343 ..."
                  autoComplete="tel"
                  className={estiloCampo}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contacto-email" className="mb-2 block text-sm text-navy">
                Mail *
              </label>
              <input
                id="contacto-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
                className={estiloCampo}
              />
            </div>

            <div>
              <label htmlFor="contacto-mensaje" className="mb-2 block text-sm text-navy">
                Mensaje *
              </label>
              <textarea
                id="contacto-mensaje"
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                placeholder="Contanos qué necesitás"
                rows={5}
                required
                className={`${estiloCampo} resize-none`}
              />
            </div>

            <div role="status" aria-live="polite">
              {status === 'sent' && (
                <p className="border-l-2 border-navy pl-4 text-navy">
                  Listo, nos llegó tu mensaje. Te respondemos apenas lo leamos.
                </p>
              )}
              {status === 'error' && (
                <p className="border-l-2 border-rojo pl-4 text-rojo">
                  No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-md bg-navy px-7 py-3.5 text-base font-medium text-crema transition-colors hover:bg-navy-claro disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
            </button>

            <p className="text-sm text-navy-suave">Usamos tus datos solo para responderte.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
