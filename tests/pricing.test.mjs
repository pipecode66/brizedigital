import { test } from 'node:test'
import assert from 'node:assert/strict'
import { offers, quote, detectCountry } from '../src/offers.ts'

// Tasas fijas de prueba, independientes de la consulta del día.
const rates = { EUR: 1 / 5000, USD: 1 / 4000 }
const price = (id, country) => quote(offers.find(offer => offer.id === id), country, rates)

test('Los planes son mensuales y solo Starter tiene precio de partida', () => {
  for (const [country, starter, pro] of [
    ['CO', '500.000', '1.000.000'],
    ['ES', '170,00', '270,00'],
    ['US', '212.50', '337.50'],
  ]) {
    const start = price('starter', country)
    const full = price('pro', country)
    assert.equal(start.prefix, 'Desde')
    assert.equal(full.prefix, '')
    assert.ok(start.amount.includes(starter))
    assert.ok(full.amount.includes(pro))
    assert.equal(start.unit, 'al mes')
    assert.equal(full.unit, 'al mes')
  }
})

test('La tarifa de software suma el ajuste internacional antes de convertir', () => {
  for (const [id, base] of Object.entries({
    landing: 1_500_000, dedicado: 2_500_000, empresarial: 3_000_000,
    menu: 800_000, tienda: 2_200_000, puntos: 2_800_000,
  })) {
    const local = price(id,'CO')
    assert.equal(local.currency, 'COP')
    assert.equal(local.unit, '')
    assert.equal(local.prefix, id === 'landing' ? '' : 'Desde')
    assert.ok(local.amount.includes(base.toLocaleString('es-CO')))
    for (const [country, currency] of [['ES','EUR'], ['US','USD']]) {
      const abroad = price(id, country)
      assert.equal(abroad.currency, currency)
      const adjusted = (base + 150_000) * rates[currency]
      const amount = adjusted.toFixed(2).replace('.', country === 'ES' ? ',' : '.')
      assert.ok(abroad.amount.includes(amount), id)
    }
  }
})

test('El rango de la landing conserva los dos extremos según el país', () => {
  for (const [country, lower, upper] of [
    ['CO','1.500.000','2.000.000'],
    ['ES','330,00','430,00'],
    ['US','412.50','537.50'],
  ]) {
    const endpoints = price('landing',country).amount.split(' – ')
    assert.equal(endpoints.length, 2)
    assert.ok(endpoints[0].includes(lower))
    assert.ok(endpoints[1].includes(upper))
  }
})

test('Identifica el país por zona horaria y usa la región si la zona es UTC', () => {
  for (const zone of ['Europe/Madrid','Atlantic/Canary','Africa/Ceuta']) {
    assert.equal(detectCountry(zone, 'en-US'), 'ES')
  }
  for (const zone of ['America/New_York','America/Los_Angeles','America/Chicago','Pacific/Honolulu',
    'America/Indianapolis','America/Indiana/Indianapolis','America/Louisville','America/Kentucky/Louisville']) {
    assert.equal(detectCountry(zone, 'es-CO'), 'US')
  }
  assert.equal(detectCountry('America/Bogota', 'en-US'), 'CO')
  assert.equal(detectCountry('UTC', 'es-ES'), 'ES')
  assert.equal(detectCountry('UTC', 'en-US'), 'US')
  assert.equal(detectCountry('America/Lima', 'es-PE'), 'CO')
})
