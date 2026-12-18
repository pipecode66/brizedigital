export const services = {
  marketing: {
    title: 'Marketing digital',
    intro: 'Partimos de una pregunta concreta. ¿Qué necesita saber tu cliente antes de comprar? Con esa respuesta elegimos los temas, los canales y el momento de cada mensaje.',
    tasks: [
      'Definimos el público, los objetivos comerciales y un calendario de contenidos para redes sociales y correo.',
      'Optimizamos las páginas de tu negocio para las búsquedas que hacen tus clientes en Google (SEO).',
      'Medimos qué contenidos generan consultas, reservas o compras y ajustamos el plan con esos datos.',
    ],
  },
  pauta: {
    title: 'Trafficker digital',
    intro: 'Tu trafficker planifica, lanza y optimiza la publicidad pagada. Si buscas reservas, por ejemplo, medimos cuánto cuesta conseguir cada cita a partir de tus anuncios.',
    tasks: [
      'Elegimos entre Meta Ads y Google Ads según tu público, su intención de compra y el presupuesto.',
      'Probamos segmentos, anuncios y páginas de destino. Configuramos la medición de acciones como formularios y ventas.',
      'Revisamos el costo por resultado y redistribuimos la inversión. Recibes un informe con los cambios y las próximas pruebas.',
    ],
  },
  software: {
    title: 'Software a medida',
    intro: 'Revisamos cómo trabaja tu equipo y dónde pierde tiempo. Diseñamos contigo las pantallas y funciones que necesita para atender clientes y organizar su operación.',
    tasks: [
      'Sitios web, landing pages y catálogos con solicitudes de cotización, reservas o pedidos.',
      'Menús digitales y programas de puntos para que tus clientes encuentren productos y canjeen premios.',
      'Sistemas de gestión para conectar ventas, inventario, órdenes de trabajo y cobros.',
    ],
  },
}

export interface Project {
  id: string
  name: string
  category: 'Apps' | 'Sitios web' | 'Gestión' | 'Tiendas'
  type: string
  description: string
  repo: string
  site?: string
  tint: string
  mobile?: boolean
  demo?: boolean
}

export const projects: Project[] = [
  {
    id: 'menu', name: 'Sandelí', category: 'Apps', type: 'Menú digital para restaurantes',
    description: 'El comensal explora la carta por categoría, consulta fotos y precios y comparte un plato desde el celular. También puede ver cómo llegar al restaurante y dejar una valoración.',
    repo: 'sandelimenuapp', site: 'https://sandelimenuapp.vercel.app/', tint: '#f1daf8', mobile: true,
  },
  {
    id: 'glamor', name: 'Confecciones Glamor', category: 'Sitios web', type: 'Catálogo y cotizaciones',
    description: 'Un catálogo para explorar batas, toallas y uniformes, guardar referencias favoritas y pedir una cotización de prendas personalizadas con bordados.',
    repo: 'glamorbrize', site: 'https://www.confeccionesglamor.com/', tint: '#c5dbdd',
  },
  {
    id: 'gestion', name: 'INTERMEDIOS Publicidad', category: 'Gestión', type: 'Software administrativo',
    description: 'Cada orden de trabajo pasa por las áreas de diseño, impresión, taller e instalación. Administración puede asignar tareas, consultar el avance, registrar abonos y revisar la cartera pendiente.',
    repo: 'softwareadministrativo', tint: '#ffdfc8', demo: true,
  },
  {
    id: 'yeyer', name: 'Yeyer Motors', category: 'Gestión', type: 'Inventario y punto de venta',
    description: 'El taller consulta las existencias y recibe avisos cuando hace falta reponer una referencia. Al convertir una cotización en venta, el sistema registra el pago y descuenta los repuestos del inventario.',
    repo: 'softwareyeyer', tint: '#c9ddf7', demo: true,
  },
  {
    id: 'fidelizacion', name: 'Sandelí', category: 'Apps', type: 'Fidelización de clientes',
    description: 'Cada cliente tiene un código propio. Desde el celular puede consultar los puntos acumulados, revisar el historial de compras y elegir qué productos canjear por sus puntos.',
    repo: 'v0-sandeli-loyalty-app', site: 'https://v0-sandeli.vercel.app/', tint: '#e0d6ff', mobile: true, demo: true,
  },
  {
    id: 'rame', name: 'RAMÉ Floristería', category: 'Sitios web', type: 'Landing page y pedidos por WhatsApp',
    description: 'Quien busca un regalo puede filtrar arreglos por flor, ocasión o color y consultar por WhatsApp. La floristería administra el catálogo desde un panel privado.',
    repo: 'ramefloristeria', site: 'https://ramefloristeria.com/', tint: '#f5d9d4',
  },
  {
    id: 'querubim', name: 'Joyería Querubim', category: 'Tiendas', type: 'Comercio electrónico',
    description: 'La tienda calcula el precio de cada joya según la talla y el peso del oro. El cliente encuentra la pieza por categoría, la añade a la canasta y puede pagar en línea con Bold.',
    repo: 'paginaproductos3dprueba', site: 'https://www.joyeriaquerubim.com/', tint: '#eddfc1',
  },
  {
    id: 'zivra', name: 'ZIVRA', category: 'Sitios web', type: 'Landing page de servicios',
    description: 'Página de presentación para un estudio de marketing. Expone sus servicios de estrategia, publicidad y automatización y conecta a los visitantes con su perfil de Instagram.',
    repo: 'ZIVRA', site: 'https://zivramd.vercel.app/', tint: '#dceab9',
  },
  {
    id: 'caja', name: 'Caja Unión', category: 'Tiendas', type: 'Vitrina empresarial',
    description: 'El Programa de Integración Empresarial reúne empresas en un directorio. Los visitantes filtran por ciudad y categoría, exploran los productos de cada empresa y contactan a su equipo por WhatsApp.',
    repo: 'CajaUnionPIE', site: 'https://v0-caja-union-pie.vercel.app/', tint: '#c1e6d3',
  },
  {
    id: 'mechanic', name: "Sacramento Mechanic's", category: 'Apps', type: 'Reservas de mecánica a domicilio',
    description: 'La aplicación de Rapi Mobile Mechanic verifica la zona de cobertura y permite elegir servicio y horario. El equipo puede revisar las citas y asignarlas a los técnicos.',
    repo: 'sacramech', site: 'https://www.rapimobilemechanic.com/', tint: '#c8d7ff',
  },
  {
    id: 'intermedios', name: 'INTERMEDIOS Publicidad', category: 'Sitios web', type: 'Web de publicidad y arquitectura',
    description: 'Un portafolio visual para conocer proyectos de fachadas, stands, mobiliario y señalización. Quienes quieren cotizar pueden pasar directamente del proyecto a una consulta por WhatsApp.',
    repo: 'intermediospublicidad', site: 'https://www.intermediospublicidad.com/', tint: '#efcfb2',
  },
  {
    id: 'lente', name: 'Lente', category: 'Sitios web', type: 'Demo de landing page y agenda',
    description: 'Demostración interactiva para un centro de oftalmología ficticio. Permite explorar monturas y simular la reserva, reprogramación o cancelación de una cita.',
    repo: 'oftalmologolanding', tint: '#cfdfe6',
  },
]

export const softwareClients: {name: string; project?: string; url?: string}[] = [
  {name: 'Sandelí', project: 'menu'},
  {name: 'INTERMEDIOS Publicidad', project: 'gestion'},
  {name: 'El Cigüeñal', url: 'https://www.rectificadoraelcigueñal.com/'},
  {name: 'CryoME'},
  {name: 'Confecciones Glamor', project: 'glamor'},
  {name: 'Joyería Querubim', project: 'querubim'},
  {name: 'Yeyer Motors', project: 'yeyer'},
  {name: 'RAMÉ Floristería', project: 'rame'},
  {name: "Sacramento Mechanic's", project: 'mechanic'},
  {name: 'CEISCOL', url: 'https://v0-ceiscol.vercel.app/'},
  {name: 'ZIVRA', project: 'zivra'},
  {name: 'Caja Unión', project: 'caja'},
]
