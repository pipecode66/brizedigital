type BaseOffer = {
  id: string
  title: string
  summary: string
  price: number
}

type ContentPlan = BaseOffer & {
  category: 'marketing'
  international: number
  fixed?: boolean
  includes: string[]
}

type SoftwareOffer = BaseOffer & {
  category: 'software'
  maximum?: number
}

export type Offer = ContentPlan | SoftwareOffer
export type Category = Offer['category']

// Todos los importes base están en pesos colombianos.
export const offers: Offer[] = [
  {
    id: 'starter', title: 'Starter', category: 'marketing',
    price: 500_000, international: 850_000,
    summary: 'Para quienes quieren contenido profesional y prefieren publicar por su cuenta.',
    includes: [
      'Calendario mensual con temas y fechas sugeridas.',
      '4 piezas al mes entre diseños y videos cortos, a partir de tus fotos y clips.',
      'Texto para cada publicación y una ronda de ajustes.',
      'Archivos listos para publicar en tus redes.',
    ],
  },
  {
    id: 'pro', title: 'Pro', category: 'marketing',
    price: 1_000_000, international: 1_350_000, fixed: true,
    summary: 'Para delegar el contenido, la gestión de tus redes y la publicidad en Meta Ads.',
    includes: [
      'Todo lo incluido en Starter, con publicación programada.',
      'Creación y manejo de perfiles en Instagram, TikTok y Facebook.',
      'Configuración de Meta Ads, segmentación, anuncios y gestión del presupuesto.',
      'Medición de conversiones, optimización e informe mensual.',
    ],
  },
  {
    id: 'landing', title: 'Landing page', category: 'software',
    price: 1_500_000, maximum: 2_000_000,
    summary: 'Una página adaptable a móviles con tu oferta, formulario de contacto y acceso directo a WhatsApp.',
  },
  {
    id: 'dedicado', title: 'Software dedicado', category: 'software',
    price: 2_500_000,
    summary: 'Una aplicación para resolver un proceso concreto, como el control de inventario, citas u órdenes de trabajo.',
  },
  {
    id: 'empresarial', title: 'Software empresarial', category: 'software',
    price: 3_000_000,
    summary: 'Conecta varias áreas del negocio con usuarios, permisos, reportes y módulos de ventas y operación.',
  },
  {
    id: 'menu', title: 'Menú digital', category: 'software',
    price: 800_000,
    summary: 'Carta con código QR, categorías, fotos y precios que tus clientes pueden consultar desde el celular.',
  },
  {
    id: 'tienda', title: 'Tienda virtual', category: 'software',
    price: 2_200_000,
    summary: 'Catálogo de productos con carrito, pedidos y conexión con una pasarela de pagos.',
  },
  {
    id: 'puntos', title: 'Fidelización de clientes', category: 'software',
    price: 2_800_000,
    summary: 'Programa de puntos con registro de clientes, historial de compras y canje de premios.',
  },
]

export const countries = {
  CO: { name: 'Colombia', currency: 'COP', locale: 'es-CO' },
  ES: { name: 'España', currency: 'EUR', locale: 'es-ES' },
  US: { name: 'Estados Unidos', currency: 'USD', locale: 'en-US' },
} as const
export type Country = keyof typeof countries

export function detectCountry(zone: string, locale: string): Country {
  if (zone === 'America/Bogota') return 'CO'
  if (['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta'].includes(zone)) return 'ES'
  if (/^(Pacific\/Honolulu|America\/(New_York|Chicago|Los_Angeles|Denver|Phoenix|Anchorage|Detroit|Boise|Adak|Juneau|Menominee|Metlakatla|Nome|Sitka|Yakutat|Indianapolis|Louisville|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+))$/.test(zone)) return 'US'
  if (!zone || zone === 'UTC') {
    const region = locale.split('-').at(-1)?.toUpperCase()
    if (region === 'ES' || region === 'US') return region
  }
  return 'CO'
}

export type Rates = { date: string; EUR: number; USD: number }

// Referencia de Frankfurter para el primer uso sin conexión.
export const fallbackRates: Rates = { date: '2026-12-18', EUR: 0.00026977, USD: 0.00028896 }

export function quote(offer: Offer, country: Country, rates: Rates) {
  const { currency, locale } = countries[country]
  const monthly = offer.category === 'marketing'
  const increase = currency !== 'COP' && !monthly ? 150_000 : 0
  const base = currency !== 'COP' && monthly ? offer.international : offer.price + increase
  const maximum = !monthly && offer.maximum ? offer.maximum + increase : undefined
  const rate = currency === 'COP' ? 1 : rates[currency]
  const format = new Intl.NumberFormat(locale, {
    style: 'currency', currency, currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: currency === 'COP' ? 0 : 2,
    minimumFractionDigits: currency === 'COP' ? 0 : 2,
  })
  const money = (amount: number) => format.format(amount * rate)
  const amount = maximum ? `${money(base)} – ${money(maximum)}` : money(base)
  const prefix = maximum || (monthly && offer.fixed) ? '' : 'Desde'
  const unit = monthly ? 'al mes' : ''
  return { prefix, amount, currency, unit, text: [prefix, amount, currency, unit].filter(Boolean).join(' ') }
}
