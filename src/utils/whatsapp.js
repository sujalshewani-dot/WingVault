export const WHATSAPP_DISPLAY_NUMBER = '03103808186'

const WHATSAPP_NUMBER = '923103808186'

export function getWhatsAppUrl(message = '') {
  const url = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${url}?text=${encodeURIComponent(message)}` : url
}
