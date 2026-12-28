import { Link } from '@tanstack/react-router'
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { products } from '@/data/products'
import { Logo } from './logo'
import { WhatsAppButton } from './whatsapp-button'

export function Footer() {
  const year = new Date().getFullYear()
  const popularProducts = products.slice(0, 6)

  return (
    <footer className="surface-footer text-cream border-t border-cream/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand intro */}
          <div className="space-y-5">
            <Logo size="md" inverted />
            <p className="text-sm leading-relaxed text-cream/80 max-w-xs">
              Single-ingredient Indian fruit, vegetable, leaf, flower, and root powders crafted in
              small batches—honest food rooted in everyday Indian tradition.
            </p>
            <WhatsAppButton label="Order on WhatsApp" variant="gold" size="sm" />
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-serif text-xl font-medium text-golden mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cream/82 transition-colors hover:text-golden"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/combos"
                  className="text-cream/82 transition-colors hover:text-golden"
                >
                  Combo Packs
                </Link>
              </li>
            </ul>
          </div>

          {/* Product links */}
          <div>
            <h2 className="font-serif text-xl font-medium text-golden mb-4">Popular Powders</h2>
            <ul className="space-y-2.5 text-sm">
              {popularProducts.map((product) => (
                <li key={product.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="text-cream/82 transition-colors hover:text-golden"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="inline-flex items-center text-golden font-medium hover:underline underline-offset-4"
                >
                  View all {products.length} products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-medium text-golden">Get in Touch</h2>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-golden" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="hover:text-golden transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-golden" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-golden transition-colors break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-golden" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/85 transition-colors hover:border-golden hover:text-golden"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/85 transition-colors hover:border-golden hover:text-golden"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/85 transition-colors hover:border-golden hover:text-golden"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-golden transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-golden transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
