import type { Dictionary } from './en'

export const es: Dictionary = {
  nav: {
    platform: 'Plataforma',
    credits: 'Créditos',
    subsellers: 'Subrevendedores',
    faq: 'FAQ',
    signIn: 'Acceder',
    cta: 'Hazte revendedor',
    menu: 'Menú',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Plataforma mayorista de distribución IPTV',
    title: 'Un único pool de créditos. Cada línea, bajo control.',
    subtitle:
      'Strong 8k ofrece a distribuidores y revendedores una consola única para asignar créditos, gestionar líneas en todos los formatos y organizar subrevendedores, diseñada para operaciones europeas e internacionales.',
    primary: 'Abrir cuenta de revendedor',
    secondary: 'Ver paquetes de créditos',
    trust: ['Infraestructura alojada en la UE', 'Sin cuota mensual de panel', 'Los créditos no caducan'],
  },
  panel: {
    title: 'Consola de revendedor',
    pool: 'Pool de créditos',
    available: 'disponibles',
    allocated: 'Asignados a subrevendedores',
    lines: 'Líneas activas',
    subsellers: 'Subrevendedores',
    recent: 'Líneas recientes',
    months: 'mes',
    status: { active: 'Activa', trial: 'Prueba', expiring: 'Por vencer' },
  },
  stats: ['Formatos de línea compatibles', 'Niveles de jerarquía', 'Disponibilidad objetivo', 'Idiomas'],
  platform: {
    eyebrow: 'Plataforma',
    title: 'Diseñada según cómo funciona la venta mayorista',
    subtitle: 'Cuatro bloques, una consola coherente. Sin hojas de cálculo ni conciliaciones manuales.',
    items: [
      {
        title: 'Pool de créditos',
        body: 'Compra créditos una vez y repártelos entre líneas y subrevendedores. Cada movimiento queda registrado con el saldo anterior y posterior.',
      },
      {
        title: 'Gestión multilínea',
        body: 'Crea, amplía, suspende y migra líneas M3U, Xtream Codes API, MAG y Enigma2 desde un único formulario.',
      },
      {
        title: 'Bouquets',
        body: 'Agrupa paquetes de contenido en bouquets y asígnalos por línea o por subrevendedor, adaptados a cada mercado.',
      },
      {
        title: 'Subrevendedores',
        body: 'Da de alta subrevendedores con sus propios límites de crédito, precios y permisos, y sigue su actividad en tiempo real.',
      },
    ],
  },
  formats: {
    eyebrow: 'Formatos de línea',
    title: 'Todos los formatos de entrega desde un solo formulario',
    subtitle: 'Genera las credenciales una vez; Strong 8k entrega el formato adecuado para cada dispositivo.',
    items: [
      'URL de lista para reproductores y apps de Smart TV.',
      'Credenciales Xtream Codes API para apps compatibles.',
      'Aprovisionamiento por dirección MAC para decodificadores MAG.',
      'Salida de bouquets y scripts Enigma2 para receptores Linux.',
    ],
  },
  hierarchy: {
    eyebrow: 'Subrevendedores',
    title: 'Una jerarquía clara, del distribuidor a la línea',
    subtitle: 'Los créditos bajan y los informes suben. Cada nivel ve solo lo que le corresponde.',
    tiers: [
      { name: 'Distribuidor', body: 'Gestiona el pool principal de créditos y fija los precios mayoristas.' },
      { name: 'Revendedor', body: 'Recibe créditos, crea líneas y gestiona sus propios subrevendedores.' },
      { name: 'Subrevendedor', body: 'Opera dentro de los límites y bouquets asignados.' },
      { name: 'Línea', body: 'La suscripción final: un crédito por línea y mes.' },
    ],
    note: 'Permisos, límites de crédito y acceso a bouquets se definen por cuenta y se heredan por defecto.',
  },
  showcase: {
    eyebrow: 'Consola',
    title: 'El panel en el que tus revendedores trabajan cada día',
    subtitle: 'Vista en directo de líneas, subrevendedores y renovaciones, y una lista de líneas rápida con filtros por subrevendedor y estado.',
    tabs: { dashboard: 'Panel', lines: 'Líneas' },
    sidebar: ['Panel', 'Líneas', 'Bouquets', 'Subrevendedores', 'Créditos', 'Registros'],
    kpis: ['Líneas totales', 'En línea ahora', 'Subrevendedores', 'Caducan en 24 h'],
    chartTitle: 'Actividad de líneas',
    legend: ['Nuevas', 'Renovaciones', 'Pruebas'],
    topTitle: 'Principales subrevendedores',
    table: {
      search: 'Buscar líneas…',
      all: 'Todos los subrevendedores',
      addNew: 'Nueva línea',
      cols: ['Usuario', 'Formato', 'Caduca', 'Bouquet', 'Subrevendedor', 'Estado', 'Con.', 'País'],
    },
    status: { online: 'En línea', offline: 'Desconectada' },
    note: 'Capturas del panel. Algunas zonas de contenido están difuminadas.',
  },
  pricing: {
    eyebrow: 'Paquetes de créditos',
    title: 'Precios mayoristas transparentes',
    subtitle: '1 crédito = 1 línea durante 1 mes. Los paquetes más grandes reducen el coste unitario.',
    perCredit: 'por crédito',
    credits: 'créditos',
    popular: 'El más elegido',
    cta: 'Empezar',
    contact: 'Hablar con ventas',
    from: 'desde',
    tiers: [
      {
        name: 'Starter',
        desc: 'Para nuevos revendedores que prueban el panel.',
        features: ['120 créditos incluidos', 'Gestión completa de líneas', 'Asignación de bouquets', 'Soporte por correo'],
      },
      {
        name: 'Growth',
        desc: 'Para revendedores consolidados con una base estable.',
        features: ['240 créditos incluidos', 'Hasta 10 subrevendedores', 'Acciones masivas sobre líneas', 'Soporte prioritario'],
      },
      {
        name: 'Professional',
        desc: 'Para revendedores con red de subrevendedores.',
        features: ['360 créditos incluidos', 'Hasta 50 subrevendedores', 'Precios personalizados por subrevendedor', 'Acceso a API'],
      },
    ],
    note: 'Precios en USD, sin IVA.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Preguntas frecuentes',
    items: [
      {
        q: "¿Qué reproductores IPTV pueden usar mis clientes?",
        a: "Cualquier reproductor que acepte una lista M3U o un acceso Xtream Codes API, como VLC, IPTV Smarters, TiviMate, IBO Player, Hot Player, IPTVnator, MyIPTV Player, XCIPTV, GSE Smart IPTV y Perfect Player. El aprovisionamiento MAG y la exportación de bouquets Enigma2 cubren los decodificadores.",
      },
      {
        q: "¿Qué puedo revisar si la reproducción es inestable en horas punta?",
        a: "Por la noche o durante emisiones en directo muy seguidas, algunas redes locales presentan más latencia de enrutamiento o fluctuaciones breves. Para acotarlo: confirma que el reproductor usa el protocolo correcto de la línea (M3U, Xtream, MAG o Enigma2), que la línea tiene asignado el bouquet previsto y revisa el estado y el historial de conexión de la línea en la consola. Si el problema continúa, envía el ID de línea y la franja horaria a soporte para una revisión manual. El resultado depende de la red local, por lo que no podemos garantizar una solución en todos los casos.",
      },
      {
        q: "¿Cómo funciona la renovación de líneas?",
        a: "Renueva una línea o varias a la vez desde la gestión multilínea. Los créditos se descuentan de tu bolsa en el momento de la renovación y la línea conserva sus credenciales y bouquets.",
      },
      {
        q: '¿Qué es un crédito?',
        a: 'Un crédito es la unidad para crear o ampliar líneas. Normalmente, un crédito equivale a una línea durante un mes; las líneas de varios meses consumen proporcionalmente.',
      },
      {
        q: '¿Caducan los créditos?',
        a: 'No. Los créditos no utilizados permanecen en tu pool hasta que los asignes.',
      },
      {
        q: '¿Qué formatos de línea se admiten?',
        a: 'Listas M3U, Xtream Codes API, MAG (por MAC) y Enigma2. Una misma línea puede emitirse en cualquiera de estos formatos.',
      },
      {
        q: '¿Cómo funcionan los subrevendedores?',
        a: 'Creas cuentas de subrevendedor, transfieres créditos desde tu pool y defines sus límites, precios y acceso a bouquets. Su actividad se integra en tus informes.',
      },
      {
        q: '¿Puedo usar el panel con mi propia marca?',
        a: 'Sí. Con el paquete Professional usas tu propio dominio, logotipo y colores.',
      },
      {
        q: '¿Quién es responsable del contenido?',
        a: 'Strong 8k proporciona herramientas de distribución y gestión. Cada socio debe garantizar que el contenido que distribuye cuenta con las licencias necesarias en sus mercados.',
      },
    ],
  },
  cta: {
    title: '¿Listo para operar tu red con Strong 8k?',
    body: 'Abre una cuenta de revendedor en minutos y empieza con 120 créditos.',
    primary: 'Abrir cuenta de revendedor',
    secondary: 'Contactar con ventas',
  },
  footer: {
    tagline: 'Infraestructura de distribución mayorista para revendedores.',
    product: 'Producto',
    company: 'Empresa',
    productLinks: ['Plataforma', 'Paquetes de créditos', 'Subrevendedores', 'FAQ'],
    companyLinks: ['Acerca de', 'Contacto', 'Términos', 'Privacidad'],
    compliance:
      'Strong 8k es una plataforma de gestión y distribución. Los socios son responsables de licenciar el contenido que distribuyen.',
    rights: 'Todos los derechos reservados.',
  },
}
