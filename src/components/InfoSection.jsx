import { Bike, Clock, ExternalLink, MapPin } from 'lucide-react'
import { BUSINESS, DELIVERY_ZONES, SCHEDULE } from '../data/business'
import { formatPrice } from '../utils/format'
import { useStoreStatus } from '../hooks/useStoreStatus'

function CardTitle({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2.5 font-display text-3xl tracking-wide text-white">
      <span className="grid size-10 place-items-center rounded-xl bg-cheddar/10 text-cheddar">
        <Icon className="size-5" aria-hidden />
      </span>
      {children}
    </h3>
  )
}

export default function InfoSection() {
  const { isOpen, label } = useStoreStatus()
  const today = new Date().toLocaleDateString('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short' })
  const todayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(today)

  return (
    <section id="info" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="chalk text-lg text-cheddar-light">cuándo y dónde</p>
      <h2 className="font-display text-6xl leading-none tracking-wide text-white sm:text-7xl">Horarios & Zonas</h2>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="card-surface p-6">
          <CardTitle icon={Clock}>Horarios</CardTitle>
          <p className={`mt-3 text-sm font-bold ${isOpen ? 'text-emerald-300' : 'text-orange-300'}`}>{label}</p>
          <ul className="mt-4 divide-y divide-line text-sm">
            {SCHEDULE.map((d) => {
              const isToday = d.day === todayIndex
              return (
                <li key={d.day} className={`flex justify-between gap-4 py-2.5 ${isToday ? 'font-bold text-cheddar-light' : 'text-zinc-300'}`}>
                  <span>{d.label}{isToday && ' (hoy)'}</span>
                  <span className="text-right">
                    {d.shifts.length ? d.shifts.map(([a, b]) => `${a}–${b}`).join(' / ') : <span className="text-zinc-500">Cerrado</span>}
                  </span>
                </li>
              )
            })}
          </ul>
        </article>

        <article className="card-surface flex flex-col p-6">
          <CardTitle icon={MapPin}>Ubicación</CardTitle>
          <p className="mt-4 font-display text-3xl leading-tight tracking-wide text-white">{BUSINESS.address}</p>
          <p className="mt-1 text-sm text-zinc-400">{BUSINESS.locality}</p>
          <div className="mt-5 flex-1 overflow-hidden rounded-xl border border-line">
            <iframe
              title="Mapa de Puebla Burgers"
              src={`https://maps.google.com/maps?q=${encodeURIComponent('Calle 52 585, Villa Elisa, Buenos Aires')}&z=15&output=embed`}
              className="h-48 w-full grayscale invert-[0.9] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
            Abrir en Google Maps <ExternalLink className="size-4" aria-hidden />
          </a>
        </article>

        <article className="card-surface p-6">
          <CardTitle icon={Bike}>Zonas de envío</CardTitle>
          <ul className="mt-5 space-y-3">
            {DELIVERY_ZONES.map((z) => (
              <li key={z.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-mate px-4 py-3">
                <span className="text-sm font-semibold text-zinc-200">{z.name}</span>
                <span className="font-display text-2xl leading-none text-cheddar-light">+{formatPrice(z.fee)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-zinc-400">
            ¿Estás fuera de estas zonas? Escribinos por WhatsApp y vemos cómo te lo hacemos llegar. También podés
            pedir Take Away y retirar en el local.
          </p>
        </article>
      </div>
    </section>
  )
}
