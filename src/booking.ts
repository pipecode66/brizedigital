import { selectedQuote, updateBookingPrice } from './pricing'

const dialog = document.querySelector<HTMLDialogElement>('#booking')!
const form = document.querySelector<HTMLFormElement>('#booking-form')!
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
const service = field('service')
const date = field('date') as HTMLInputElement
const time = field('time')
const mode = field('mode')
const place = field('place')
const timeNote = document.querySelector<HTMLElement>('#time-note')!
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
const bogota = 'America/Bogota'

function formatInstant(instant: Date, timeZone: string) {
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle:'long', timeStyle:'short', hourCycle:'h23', timeZone,
  }).format(instant)
}

function localDay(instant: Date) {
  const year = instant.getFullYear()
  const month = String(instant.getMonth() + 1).padStart(2, '0')
  const day = String(instant.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function appointment() {
  const now = new Date()
  date.min = localDay(now)
  time.setCustomValidity('')
  timeNote.classList.remove('error')
  timeNote.textContent = 'Hora de tu dispositivo · ' + zone.replaceAll('_', ' ')
  if (!date.value || !time.value) return
  const instant = new Date(date.value + 'T' + time.value)
  // Al adelantar el reloj hay horas que el navegador desplaza automáticamente.
  if (Number.isNaN(instant.getTime()) || localDay(instant) !== date.value ||
      instant.toTimeString().slice(0,5) !== time.value.slice(0,5)) {
    time.setCustomValidity('Esa hora no existe en tu zona horaria. Elige otra.')
  } else if (instant <= now) {
    time.setCustomValidity('Elige una fecha y una hora futuras.')
  }
  if (time.validationMessage) {
    timeNote.classList.add('error')
    timeNote.textContent = time.validationMessage
    return
  }
  if (zone !== bogota) timeNote.textContent += ' · En Bogotá, ' + formatInstant(instant, bogota)
  return instant
}

function updateMode() {
  const inPerson = mode.value === 'presencial'
  place.disabled = !inPerson
  place.required = inPerson
  place.closest('label')!.hidden = !inPerson
  place.setCustomValidity('')
}

function validateText() {
  for (const control of [field('name'), place, field('reason')]) {
    control.setCustomValidity(control.required && !control.value.trim() ? 'Completa este campo.' : '')
  }
}

function submit(event: SubmitEvent) {
  event.preventDefault()
  const instant = appointment()
  validateText()
  if (!form.reportValidity() || !instant) return

  const quote = selectedQuote()
  const email = field('email').value.trim()
  const inPerson = mode.value === 'presencial'
  const message = [
    'Hola, Brize. Me gustaría solicitar una cita.',
    `Nombre: ${field('name').value.trim()}`,
    email && `Correo: ${email}`,
    `País: ${quote.country}`,
    `Servicio: ${quote.service}`,
    quote.price && `Precio de referencia: ${quote.price}`,
    service.value === 'pro' && 'Inversión publicitaria aparte.',
    quote.reference && `Fecha de la tasa de cambio: ${quote.reference}`,
    `Fecha y hora local: ${formatInstant(instant,zone)} (${zone})`,
    zone !== bogota && `Hora de Bogotá: ${formatInstant(instant,bogota)}`,
    `Modalidad: ${inPerson ? 'Presencial' : 'Virtual'}`,
    `Lugar: ${inPerson ? place.value.trim() : 'Videollamada por WhatsApp'}`,
    `Motivo: ${field('reason').value.trim()}`,
    '¿Me confirmas la disponibilidad?',
  ].filter(Boolean).join('\n')
  window.location.assign('https://wa.me/573185678020?text=' + encodeURIComponent(message))
}

export function initBooking() {
  mode.addEventListener('change', updateMode)
  for (const input of [date, time]) input.addEventListener('input', appointment)
  form.addEventListener('input', event => {
    const input = event.target as HTMLInputElement
    if (['name', 'place', 'reason'].includes(input.name)) input.setCustomValidity('')
  })
  form.addEventListener('submit', submit)
  document.addEventListener('click', event => {
    const trigger = (event.target as Element).closest<HTMLButtonElement>('[data-book]')
    if (!trigger) return
    service.value = trigger.dataset.book || 'general'
    updateBookingPrice()
    updateMode()
    appointment()
    dialog.showModal()
    dialog.scrollTop = 0
  })
}
