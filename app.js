const projects = [
  ['Arka','Un punto de venta para pequeños negocios cubanos que permite cobrar sin internet.', 'Tauri · React · Rust · SQLite',
  'Una tienda necesita seguir vendiendo aunque se caiga la red. Diseñé Arka para registrar ventas, compras, movimientos de caja e inventario en una base SQLite local.',
  'La aplicación genera asientos de partida doble y permite sincronizar los equipos con resolución de conflictos. También admite el intercambio mediante archivos cifrados para negocios sin conexión estable.', 'arka-releases/releases'],
  ['Nexo · Capital humano','Sistema de recursos humanos en desarrollo. Desde la apertura de una plaza hasta la incorporación y formación de la persona seleccionada.', 'Next.js · TypeScript · Django REST Framework · PostgreSQL',
  'Estoy desarrollando Nexo para que el equipo de recursos humanos pueda reconstruir cómo se cubrió cada plaza. El expediente reúne los documentos, las evaluaciones y la decisión del comité. Si hay una reclamación, se puede consultar el historial de la candidatura.',
  'Conecté la interfaz de Next.js con una API en Django. Para evitar que dos personas sobrescriban los cambios de la otra, el sistema comprueba la versión del registro antes de guardarlo. El piloto funciona con datos de prueba.'],
  ['Lumbre','Una biblioteca de bolsillo para descargar libros y leerlos sin conexión en Android.', 'React Native · Expo · SQLite',
  'Lumbre permite buscar libros en Gutendex o importar un EPUB desde el teléfono. El archivo se conserva en el dispositivo y los metadatos se guardan en SQLite.',
  'Integré Readium para recordar la página y ajustar la tipografía, los márgenes y el color de cada libro por separado. Una vez descargado, el libro se puede abrir sin red ni cuenta.', 'lumbre-lector',true],
  ['Coteja','Conciliación mensual de ventas y cuentas con evidencia de cada diferencia.', 'Python · Docker',
  'Al cerrar el mes, un auditor necesita rastrear cada descuadre hasta su origen. Coteja compara el diario de ventas con el de cuentas y conserva la referencia a las filas de cada documento.',
  'El proyecto se ejecuta localmente con Docker e incluye ventas a crédito ficticias y un catálogo de cuentas simulado para reproducir la revisión sin documentos de clientes.', 'reto-conciliacion-auditoria',true],
  ['Gestión de recargas','Un piloto para supervisar cargadores eléctricos y conciliar sesiones con el punto de venta.', 'Django · React · Modbus TCP',
  'El sistema relaciona las sesiones de carga con los cupos contratados. La consola de operación y la pantalla del cliente muestran distintas vistas de la recarga.',
  'El piloto de laboratorio usa Modbus TCP para comunicarse con los cargadores y permite contrastar las sesiones con las ventas en Odoo. Está en fase de validación.'],
  ['ERP empresarial','Herramientas para registrar ventas, revisar caja y calcular costes de producción.', 'React · TypeScript · TanStack Query',
  'Implementé un flujo para importar ventas desde Excel. Antes de confirmar la carga se pueden revisar los registros, comparar cantidades e importes y localizar errores.',
  'También desarrollé validaciones de existencias y conversiones de unidades, y trabajé en reportes que separan los sobrantes y faltantes de caja por moneda.']
]
const $ = selector => document.querySelector(selector)
const modal = $('dialog')
const grid = $('.grid')
projects.forEach(([name,summary,tech,problem,solution,url,open],index)=>{
  const card = document.createElement('button')
  card.className='card'
  const panel = [0,4,1,2,3,5][index]
  const art = `<span class="art" style="background-position:${panel%2*100}% ${Math.floor(panel/2)*50}%"></span>`
  const label = open ? 'Público' : 'Privado'
  card.innerHTML=art+`<span class="info"><small>${label}</small><span class="name">${name} <svg aria-hidden="true" class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg></span>${summary}</span>`
  card.onclick=()=>{
    $('#detail').innerHTML=art+`<div class="info"><small>Código ${label.toLowerCase()}</small><h2 id="title">${name}</h2><strong>${tech}</strong><p>${problem}</p><p>${solution}</p>
    ${url?`<a class="btn primary" href="https://github.com/kevynperez-dev/${url}">${open?'Ver código en GitHub':'Ver versiones públicas'} <svg aria-hidden="true" class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg></a>`:''}</div>`
    modal.showModal()
    modal.scrollTop=0
  }
  grid.append(card)
})
const filters = document.querySelectorAll('.filters button')
filters.forEach((button,i)=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===button))
  projects.forEach((p,n)=>grid.children[n].hidden=i!==0 && !!p[6] !== (i===1))
})
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const menu=$('.menu')
function toggle(show){
  menu.setAttribute('aria-expanded',show)
  $('nav').classList.toggle('show',show)
}
menu.onclick=()=>toggle(!$('nav').classList.contains('show'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
