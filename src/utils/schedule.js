import { SCHEDULE } from '../data/business'

const TZ = 'America/Argentina/Buenos_Aires'

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Día y minuto actuales en hora argentina, sin importar la zona del dispositivo. */
function nowInArgentina(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type) => parts.find((p) => p.type === type)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** Turnos de un día como rangos en minutos; "00:00" de cierre = 1440 (medianoche). */
const shiftsFor = (day) =>
  (SCHEDULE.find((d) => d.day === day)?.shifts ?? []).map(([open, close]) => {
    const start = toMinutes(open)
    let end = toMinutes(close)
    if (end <= start) end += 1440
    return { start, end, open, close }
  })

/**
 * Devuelve { isOpen, label } para el badge.
 * label: "Abierto · cierra 00:00" o "Cerrado · abre mar 12:00".
 */
export function getStoreStatus(date = new Date()) {
  const { day, minutes } = nowInArgentina(date)

  // Turno de hoy en curso
  const current = shiftsFor(day).find((s) => minutes >= s.start && minutes < s.end)
  // Turno de ayer que cruza la medianoche
  const prevDay = (day + 6) % 7
  const spill = shiftsFor(prevDay).find((s) => s.end > 1440 && minutes < s.end - 1440)

  const open = current ?? spill
  if (open) {
    return { isOpen: true, label: `Abierto · cierra ${open.close}` }
  }

  // Próxima apertura: hoy más tarde o en los próximos 7 días
  const shortDays = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
  for (let offset = 0; offset < 8; offset++) {
    const d = (day + offset) % 7
    const next = shiftsFor(d).find((s) => offset > 0 || s.start > minutes)
    if (next) {
      const when = offset === 0 ? 'hoy' : offset === 1 ? 'mañana' : shortDays[d]
      return { isOpen: false, label: `Cerrado · abre ${when} ${next.open}` }
    }
  }
  return { isOpen: false, label: 'Cerrado' }
}
