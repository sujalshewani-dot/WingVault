import { siFacebook, siInstagram, siYoutube } from 'simple-icons'

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: siInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: siFacebook },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: siYoutube },
]

export default function Footer() {
  return (
    <footer className="storefront-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src="/media/wingvault-logo.png" alt="WingVault" />
          <div>
            <span>Precision die-cast aircraft</span>
          </div>
        </div>
        <div className="footer-socials">
          <span>Follow us</span>
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 WingVault. All rights reserved.</span>
        <span>Precision die-cast aircraft collection</span>
      </div>
    </footer>
  )
}
