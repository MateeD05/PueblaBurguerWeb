import { MapPin, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import InstagramIcon from './ui/InstagramIcon'
import { BUSINESS } from '../data/business'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-carbon">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left">
        <Logo className="w-40" />

        <div className="space-y-2 text-sm text-zinc-400">
          <p className="flex items-center justify-center gap-2 md:justify-start">
            <MapPin className="size-4 text-cheddar" aria-hidden /> {BUSINESS.address}, {BUSINESS.locality}
          </p>
          <p>Burgers caseras desde {BUSINESS.since}.</p>
        </div>

        <div className="flex gap-3">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-xl border border-line text-zinc-300 transition hover:border-cheddar hover:text-cheddar-light"
            aria-label={`Instagram @${BUSINESS.instagram}`}
          >
            <InstagramIcon />
          </a>
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-xl border border-line text-zinc-300 transition hover:border-[#25D366] hover:text-[#25D366]"
            aria-label="WhatsApp"
          >
            <MessageCircle className="size-5" />
          </a>
        </div>
      </div>
      <p className="border-t border-line pt-4 pb-24 text-center md:pb-4 text-xs text-zinc-600">
        © {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.tagline}
      </p>
    </footer>
  )
}
