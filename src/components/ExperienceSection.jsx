import { Beer, ChefHat, Dog, Music } from 'lucide-react'
import InstagramIcon from './ui/InstagramIcon'
import SafeImage from './ui/SafeImage'
import { BUSINESS } from '../data/business'

const FEATURES = [
  {
    icon: ChefHat,
    title: '100% casero',
    text: 'Panes, salsas, alioli y medallones veggie hechos por nosotros todos los días.',
  },
  {
    icon: Music,
    title: 'Bandas en vivo',
    text: 'Noches de música en el local. Seguinos en Instagram para ver la agenda.',
  },
  {
    icon: Beer,
    title: 'Birra artesanal',
    text: 'Pintas tiradas de cervecerías de la zona, rotando variedades.',
  },
  {
    icon: Dog,
    title: 'Patio Pet Friendly',
    text: 'Vení con tu perro: hay patio, agua fresca y lugar para todos.',
  },
]

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=70', alt: 'Banda tocando en vivo', tag: 'NOCHE DE BANDAS' },
  { src: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=70', alt: 'Pintas de cerveza artesanal', tag: 'BIRRA TIRADA' },
]

export default function ExperienceSection() {
  return (
    <section id="local" className="relative border-y border-line bg-carbon">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="chalk text-lg text-cheddar-light">desde {BUSINESS.since} en Villa Elisa</p>
          <h2 className="font-display text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl">
            El Local
            <span className="text-brasa"> & </span>
            Eventos
          </h2>
          <p className="mt-5 max-w-lg text-zinc-300">
            Arrancamos en {BUSINESS.since} con una plancha y una idea: burgers caseras, bien hechas y sin vueltas.
            Hoy Puebla es el lugar del barrio para comer rico, tomar una birra y escuchar buena música.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-line bg-carbon-2 p-4">
                <Icon className="size-6 text-cheddar" aria-hidden />
                <h3 className="mt-3 font-display text-2xl tracking-wide text-white">{title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{text}</p>
              </li>
            ))}
          </ul>

          <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
            <InstagramIcon /> Seguinos en @{BUSINESS.instagram}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 self-center">
          {GALLERY.map((g, i) => (
            <figure
              key={g.src}
              className={`relative overflow-hidden rounded-3xl border border-line ${i === 0 ? 'mt-10 -rotate-2' : 'rotate-2'}`}
            >
              <SafeImage src={g.src} alt={g.alt} className="aspect-[3/4] w-full" />
              <div className="absolute inset-0 bg-linear-to-t from-mate/90 via-transparent to-transparent" />
              <figcaption className={`chalk absolute bottom-3 left-3 text-lg ${i ? 'text-white' : 'text-cheddar-light'}`}>
                {g.tag}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
