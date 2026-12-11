import { siWhatsapp } from 'simple-icons'
import { getWhatsAppUrl } from '../../utils/whatsapp'

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={siWhatsapp.path} />
      </svg>
    </a>
  )
}
