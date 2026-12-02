// Servicios de la landing. Para cambiar un precio o un texto, se toca acá.
//
// Campos:
//   titulo, descripcion: lo que se ve en la tarjeta
//   precio:     { monto, unidad, etiqueta } o null si no hay precio
//   sinPrecio:  texto que va en lugar del precio cuando es null
//   extras:     líneas chicas debajo del precio (opcional)
//   link:       { texto, url } para un link externo (opcional)
//   nota:       aclaración chica al final de la tarjeta (opcional)
//   mensaje:    texto que llega precargado al WhatsApp

export const servicios = [
  {
    id: 'web-sistemas',
    titulo: 'Páginas web y sistemas',
    descripcion:
      'Hacemos la página de tu negocio o un sistema para que dejes de llevar el stock, las ventas o los clientes en planillas sueltas. Primero vemos con vos cómo trabajás y después lo armamos.',
    precio: null,
    sinPrecio: 'Te pasamos presupuesto sin compromiso.',
    mensaje: 'Hola, quería pedirles presupuesto para una página web o un sistema.',
  },
  {
    id: 'agenda-digital',
    titulo: 'Agenda Digital',
    descripcion:
      'Es una agenda online para consultorios, peluquerías y cualquier negocio que trabaje con turnos. Tus clientes reservan desde el celular y vos ves todo en un solo lugar. Nosotros la configuramos y te enseñamos a usarla.',
    precio: { monto: '$30.000', unidad: 'por mes', etiqueta: 'Precio de lanzamiento' },
    extras: [
      '+$10.000 por cada profesional extra',
      '20% de descuento si pagás el año completo',
    ],
    link: { texto: 'Ver la agenda', url: 'https://agendadigital.solucionesbushido.com.ar' },
    mensaje: 'Hola, quiero consultar por la Agenda Digital.',
  },
  {
    id: 'servicio-tecnico',
    titulo: 'Servicio técnico de PC y notebooks',
    descripcion:
      'Si la compu anda lenta, no prende o hay que formatearla, la revisamos y te decimos qué tiene y cuánto sale antes de tocar nada. También hacemos limpieza y mantenimiento, que es lo que más alarga la vida del equipo. Los repuestos van aparte.',
    precio: { monto: '$46.000', unidad: 'el mantenimiento', etiqueta: 'Desde' },
    nota: 'Si es algo de configuración del celular, también te damos una mano.',
    mensaje: 'Hola, tengo una computadora o notebook que necesito que revisen.',
  },
  {
    id: 'capacitaciones',
    titulo: 'Capacitaciones',
    descripcion:
      'Damos charlas y talleres de ciberseguridad y de cómo usar la compu y el celular sin exponerse, para vecinos, municipios e instituciones que quieran organizar una.',
    precio: null,
    sinPrecio: 'Consultanos.',
    mensaje: 'Hola, quería consultar por una capacitación.',
  },
]
