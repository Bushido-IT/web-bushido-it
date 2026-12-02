// Datos de contacto de Bushido IT. Si cambia algo, se cambia acá y listo.

export const WHATSAPP_NUMERO = '5493436230863'
export const WHATSAPP_VISIBLE = '343 623-0863'

export const EMAIL = 'contactobushidoit@gmail.com'

export const INSTAGRAM_USUARIO = '@bushido.it.er'
export const INSTAGRAM_URL = 'https://www.instagram.com/bushido.it.er/'

export const UBICACION = 'Paraná, Entre Ríos'

// Arma el link de WhatsApp con un mensaje ya escrito.
// Uso: waLink('Hola, quiero consultar por la Agenda Digital')
export function waLink(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}
