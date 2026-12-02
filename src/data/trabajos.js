// Trabajos que aparecen en la sección "Trabajos".
//
// CÓMO AGREGAR UNO NUEVO
// 1. Guardá la imagen en public/trabajos/ (ej: public/trabajos/panaderia-centro.jpg).
//    Que sea horizontal (4:3 queda bien) y liviana: menos de 300 KB.
// 2. Copiá un bloque { ... } de abajo, pegalo al principio de la lista y completá los campos.
//    El orden de la lista es el orden en que se ven.
//
// Campos:
//   titulo:      nombre del trabajo
//   descripcion: una línea contando qué hicimos
//   imagen:      ruta desde public/, empezando con "/" (ej: '/trabajos/panaderia-centro.jpg')
//   alt:         qué se ve en la imagen, para lectores de pantalla (ej: 'Página web de la panadería en un celular')
//   link:        opcional. Dirección para ver el trabajo. Si no hay, dejalo en ''
//
// Con hasta 3 trabajos se muestran en grilla. Con 4 o más, pasan a un carrusel que se desliza de costado.

export const trabajos = [
  {
    titulo: '[COMPLETAR] Nombre del trabajo',
    descripcion: '[COMPLETAR] Una línea contando qué hicimos y para quién.',
    imagen: '',
    alt: '',
    link: '',
  },
  {
    titulo: '[COMPLETAR] Otro trabajo',
    descripcion: '[COMPLETAR] Una línea contando qué hicimos y para quién.',
    imagen: '',
    alt: '',
    link: '',
  },
]
