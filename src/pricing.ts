import { countries, detectCountry, fallbackRates, offers, quote } from './offers'
import type { Category, Country, Offer, Rates } from './offers'

const countryKey = 'brize.country'
const ratesKey = 'brize.rates'

function read(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

function save(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* El selector también funciona sin almacenamiento. */ }
}

function initialCountry(): Country {
  const saved = read(countryKey)
  if (saved === 'CO' || saved === 'ES' || saved === 'US') return saved
  return detectCountry(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.language)
}

function validRate(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

function cachedRates(): Rates {
  try {
    const cached = JSON.parse(read(ratesKey) || 'null')
    if (cached && validRate(cached.EUR) && validRate(cached.USD) && validDate(cached.date) &&
        cached.date >= fallbackRates.date && cached.date <= today) {
      return { date:cached.date, EUR:cached.EUR, USD:cached.USD }
    }
  } catch { /* Si la caché es inválida, se usa la referencia incluida. */ }
  return fallbackRates
}

function validDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value))
}

const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'America/Bogota'}).format(new Date())
let country = initialCountry()
let rates = cachedRates()
let loading = false
let offline = false
let category: Category = 'marketing'

const panels = document.querySelector<HTMLElement>('#offers')!
const note = document.querySelector<HTMLElement>('#price-note')!
const exchangeNote = document.querySelector<HTMLElement>('#exchange-note')!
const selectors = document.querySelectorAll<HTMLSelectElement>('select[name="country"]')
const switches = document.querySelectorAll<HTMLButtonElement>('.pricing-controls button')
const serviceSelect = document.querySelector<HTMLSelectElement>('#booking-service')!
const bookingPrice = document.querySelector<HTMLOutputElement>('#booking-price')!

function serviceName(offer: Offer) {
  return offer.category === 'marketing' ? 'Plan ' + offer.title : offer.title
}

export function selectedQuote() {
  const offer = offers.find(item => item.id === serviceSelect.value)
  return {
    country: countries[country].name,
    service: serviceSelect.selectedOptions[0].text,
    price: offer ? quote(offer, country, rates).text : '',
    reference: country === 'CO' || !offer ? '' : rates.date,
  }
}

export function updateBookingPrice() {
  const { price, reference } = selectedQuote()
  bookingPrice.value = price ? (reference ? 'Aprox. ' : '') + price : ''
  bookingPrice.hidden = !price
}

function renderOffers() {
  const marketing = category === 'marketing'
  panels.className = marketing ? 'content-plans' : 'software-prices'
  panels.innerHTML = offers.filter(offer => offer.category === category).map(offer => {
    const pro = offer.id === 'pro'
    const items = offer.category === 'marketing' ? `
      <ul>${offer.includes.map(text => `
        <li><svg aria-hidden="true"><use href="#check"/></svg>${text}</li>`).join('')}</ul>` : ''
    return `
      <article class="offer${pro ? ' offer-pro' : ''}">
        <h3>${offer.title}</h3>
        <p>${offer.summary}</p>
        <div class="price" data-price="${offer.id}"></div>
        ${items}
        <button class="${marketing ? 'btn ' + (pro ? 'orange' : 'blue') : 'more'}"
          data-book="${offer.id}" aria-haspopup="dialog" aria-label="Agendar cita para ${serviceName(offer)}">
          Agendar cita <svg aria-hidden="true"><use href="#${marketing ? 'calendar' : 'out'}"/></svg>
        </button>
      </article>`
  }).join('')
  note.textContent = marketing
    ? 'La inversión publicitaria en Meta Ads se paga aparte de la mensualidad.'
    : 'Precios orientativos por proyecto. La cotización final depende de las funciones e integraciones que necesites.'
  updatePrices()
}

function updatePrices() {
  panels.querySelectorAll<HTMLElement>('[data-price]').forEach(container => {
    const offer = offers.find(item => item.id === container.dataset.price)!
    const price = quote(offer, country, rates)
    container.innerHTML = `
      ${price.prefix ? `<span>${price.prefix}</span>` : ''}
      <strong>${price.amount}</strong>
      <span>${price.currency} ${price.unit}</span>`
  })
  updateBookingPrice()
  const { currency } = countries[country]
  exchangeNote.hidden = currency === 'COP'
  if (currency === 'COP') return
  const date = new Intl.DateTimeFormat('es-CO', {dateStyle:'medium',timeZone:'UTC'}).format(new Date(rates.date))
  const status = loading ? 'Actualizando tasa…' : offline ? 'Usamos la última tasa guardada.' : ''
  const value = (1 / rates[currency]).toLocaleString('es-CO', { maximumFractionDigits:2 })
  exchangeNote.innerHTML = `Precios internacionales aproximados. 1 ${currency} = ${value} COP ·
    <a href="https://frankfurter.dev/" target="_blank" rel="noopener noreferrer">Frankfurter</a>, ${date}. ${status}`
}

async function refreshRates() {
  if (loading || country === 'CO' || (rates !== fallbackRates && rates.date === today)) return
  loading = true
  updatePrices()
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 5000)
  try {
    const result = await fetch(
      'https://api.frankfurter.dev/v2/rates?base=COP&quotes=EUR,USD&date=' + today,
      { signal:controller.signal, referrerPolicy:'no-referrer' },
    )
    if (!result.ok) throw new Error('Tasa no disponible')
    const rows: {base:string; quote:string; date:string; rate:number}[] = await result.json()
    const find = (code: string) => rows.find(row => row.base === 'COP' && row.quote === code)
    const eur = find('EUR')
    const usd = find('USD')
    if (!eur || !usd || !validRate(eur.rate) || !validRate(usd.rate) ||
        eur.date !== usd.date || !validDate(eur.date) ||
        eur.date < rates.date || eur.date > today) throw new Error('Tasa inválida')
    rates = { date:eur.date, EUR:eur.rate, USD:usd.rate }
    save(ratesKey, JSON.stringify(rates))
    offline = false
  } catch {
    offline = true
  } finally {
    window.clearTimeout(timeout)
    loading = false
    updatePrices()
  }
}

export function showCategory(next: Category) {
  category = next
  switches.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)))
  renderOffers()
}

export function initPricing() {
  for (const select of selectors) {
    for (const [code, {name, currency}] of Object.entries(countries)) {
      select.add(new Option(`${name} · ${currency}`, code))
    }
    select.value = country
    select.addEventListener('change', () => {
      country = select.value as Country
      save(countryKey, country)
      selectors.forEach(other => { other.value = country })
      updatePrices()
      void refreshRates()
    })
  }
  serviceSelect.add(new Option('Asesoría general', 'general'))
  for (const offer of offers) serviceSelect.add(new Option(serviceName(offer), offer.id))
  serviceSelect.add(new Option('Trafficker digital', 'pauta'))
  serviceSelect.addEventListener('change', updateBookingPrice)
  switches.forEach(button => button.addEventListener('click', () => showCategory(button.dataset.category as Category)))
  showCategory(category)
  void refreshRates()
}
