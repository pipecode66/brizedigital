import { projects, services, softwareClients, type Project } from './catalog'
import { initPricing, showCategory } from './pricing'
import { initBooking } from './booking'

function element<T extends HTMLElement = HTMLElement>(selector: string) {
  return document.querySelector<T>(selector)!
}

const header = element('header')
const menu = element<HTMLButtonElement>('#menu')
const navigation = document.querySelectorAll<HTMLAnchorElement>('#nav a')
const sections = Array.from(document.querySelectorAll('main section[id]'))

function setMenu(open: boolean) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
}

function syncHeader() {
  header.classList.toggle('solid', window.scrollY > 32)
  const current = sections.filter(section => section.getBoundingClientRect().top < window.innerHeight * .38).at(-1)
  for (const link of navigation) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}

menu.addEventListener('click', () => {
  const open = !header.classList.contains('open')
  setMenu(open)
  if (open) navigation[0].focus({preventScroll:true})
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (event.relatedTarget instanceof Node && !header.contains(event.relatedTarget)) setMenu(false)
})
window.addEventListener('scroll', syncHeader, {passive:true})
window.addEventListener('resize', () => {
  if (window.innerWidth > 800) setMenu(false)
  syncHeader()
})

const icon = (name: string) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const external = 'target="_blank" rel="noopener noreferrer"'
const grid = element('#projects')
const filters = element('#filters')
const showAll = element<HTMLButtonElement>('#show-all')
const limit = 6
let active = 'Todos'
let expanded = false
const categories = ['Todos', ...new Set(projects.map(item => item.category))]

filters.innerHTML = categories.map(category => `<button>${category}</button>`).join('')
filters.addEventListener('click', event => {
  const button = (event.target as Element).closest('button')
  if (!button || button.textContent === active) return
  active = button.textContent!
  expanded = false
  showProjects()
})

function showProjects() {
  const matches = projects.filter(item => active === 'Todos' || item.category === active)
  const visible = expanded ? matches : matches.slice(0,limit)
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.textContent === active))
  }
  grid.innerHTML = visible.map(item => `
    <button class="project" data-project="${item.id}" aria-haspopup="dialog">
      <span class="shot ${item.mobile ? 'mobile' : ''}" style="--tint:${item.tint}">
        <img src="./proyectos/${item.id}.webp" loading="lazy" alt="">
      </span>
      <span class="project-name">${item.name}${icon('out')}</span>
      <span class="project-category">${item.type}</span>
    </button>`).join('')
  showAll.hidden = matches.length <= limit
  showAll.setAttribute('aria-expanded', String(expanded))
  showAll.innerHTML = expanded ? 'Ver menos ' + icon('down') : 'Ver más proyectos ' + icon('plus')
  element('#results').textContent = `Mostrando ${visible.length} de ${matches.length} proyectos`
}

showAll.addEventListener('click', () => {
  expanded = !expanded
  showProjects()
  const first = grid.children[expanded ? limit : 0] as HTMLElement
  first.focus({preventScroll:true})
  first.scrollIntoView({block:'center'})
})

element('#brands-list').innerHTML = softwareClients.map(({name, project, url}) => {
  if (project) return `<li><button data-project="${project}" aria-haspopup="dialog">${name}${icon('out')}</button></li>`
  if (url) return `<li><a href="${url}" ${external}>${name}${icon('out')}</a></li>`
  return `<li><span>${name}</span></li>`
}).join('')

const dialog = element<HTMLDialogElement>('#details')
const detail = element('#detail')

function contact(subject: string, compact = false) {
  const message = encodeURIComponent(`Hola Brize, me interesa ${subject}. ¿Podemos hablar?`)
  return `<a class="${compact ? 'more' : 'btn blue'}" href="https://wa.me/573185678020?text=${message}" ${external}>${icon('wa')} ${compact ? 'WhatsApp' : 'Consultar por WhatsApp'}</a>`
}

function showDialog(html: string) {
  detail.innerHTML = html
  dialog.showModal()
  dialog.scrollTop = 0
}

function projectDetails(project: Project) {
  const image = './proyectos/' + project.id + '.webp'
  showDialog(`
    <div class="preview" style="--tint:${project.tint}">
      <a href="${image}" ${external} aria-label="Ampliar captura de ${project.name}">
        <img src="${image}" alt="${project.type} de ${project.name}">
      </a>
    </div>
    <div class="copy">
      <p class="label">${project.type}</p>
      <h2 id="detail-title">${project.name}</h2>
      <p>${project.description}</p>
      ${project.demo ? '<small>La captura muestra datos de ejemplo.</small>' : ''}
      <div class="actions">
        ${project.site ? `<a href="${project.site}" ${external} class="btn blue">Visitar sitio ${icon('out')}</a>` : contact('un proyecto similar al de ' + project.name)}
        <a href="https://github.com/pipecode66/${project.repo}" ${external} class="more">${icon('github')} Ver en GitHub ${icon('out')}</a>
      </div>
    </div>`)
}

function serviceDetails(key: keyof typeof services) {
  const service = services[key]
  showDialog(`
    <div class="copy">
      <p class="label">Servicios</p>
      <h2 id="detail-title">${service.title}</h2>
      <p>${service.intro}</p>
      <ul>${service.tasks.map(task => `<li>${task}</li>`).join('')}</ul>
      <div class="actions">
        <a href="#precios" data-plans="${key}" class="btn blue">Ver precios ${icon('down')}</a>
        ${contact('el servicio de ' + service.title, true)}
        <a href="mailto:juancarrillo6586@gmail.com?subject=${encodeURIComponent('Consulta sobre ' + service.title)}" class="more">${icon('mail')} Enviar correo</a>
      </div>
    </div>`)
}

document.addEventListener('click', event => {
  const target = event.target as Element
  if (!target.closest('#menu')) setMenu(false)
  const plansLink = target.closest<HTMLAnchorElement>('[data-plans]')
  if (plansLink) {
    dialog.close()
    showCategory(plansLink.dataset.plans === 'software' ? 'software' : 'marketing')
  }
  const trigger = target.closest('button')
  const key = trigger?.dataset.service as keyof typeof services | undefined
  if (key) serviceDetails(key)
  if (trigger?.dataset.project) {
    const project = projects.find(item => item.id === trigger.dataset.project)
    if (project) projectDetails(project)
  }
})
for (const modal of document.querySelectorAll('dialog')) {
  modal.querySelector('.close')!.addEventListener('click', () => modal.close())
  modal.addEventListener('click', event => {
    if (event.target !== modal) return
    const box = modal.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close()
  })
}

initPricing()
initBooking()
showProjects()
syncHeader()
