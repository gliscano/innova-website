import type { Metadata } from 'next'
import Link from "next/link"
import Image from 'next/image'

import Header from "../components/Header"
import Footer from "../components/Footer"
import { absoluteUrl, DEFAULT_OG_IMAGE } from '../lib/siteUrl'

export const metadata: Metadata = {
  title: 'Términos y Condiciones',
  description: 'Conocé los términos y condiciones de compra de Innova. Políticas de producción, envío, cancelación, garantía y devolución.',
  alternates: { canonical: absoluteUrl('/terminos-y-condiciones') },
  openGraph: {
    title: 'Términos y Condiciones | Innova',
    description: 'Políticas de producción, envío, cancelación, garantía y devolución de Innova.',
    url: absoluteUrl('/terminos-y-condiciones'),
    images: [DEFAULT_OG_IMAGE],
  },
}

const LAST_UPDATED = '21 de noviembre de 2026'

/**
 * Datos del titular del sitio (identificación del proveedor exigida para el comercio electrónico).
 * TODO: completar `razonSocial` y `cuit`. Mientras estén vacíos, esas líneas no se muestran.
 */
const TITULAR = {
  razonSocial: '',
  cuit: '',
  domicilio: 'Av. San Martín 1777 PB B, Vicente López, Buenos Aires',
  email: 'store@innova54.com',
  whatsapp: '+54 9 11 7114-2152',
}

type Section = {
  id: string
  title: string
  icon: string
  content: string | string[]
}

const sections: Section[] = [
  {
    id: "propiedad-intelectual",
    title: "Propiedad intelectual de Innova",
    icon: 'shield',
    content: [
      "La marca Innova, las fotografías, los textos y los diseños publicados en este sitio, así como los archivos de diseño creados para cada pedido, son propiedad de Innova y están protegidos por la legislación de propiedad intelectual. La compra de un fondo transfiere la propiedad del producto físico, pero no los derechos sobre el diseño: no está permitido reproducirlo, imprimirlo con terceros ni comercializar copias sin autorización previa, expresa y por escrito de Innova. Los archivos digitales no se entregan, salvo acuerdo expreso.",
      "Innova no cuenta con terceros habilitados para actuar en representación de la marca.",
    ],
  },
  {
    id: "contenido-cliente",
    title: "Contenido provisto por el cliente",
    icon: 'palette',
    content: [
      "Cuando el cliente aporta imágenes, fotografías, logos, marcas, personajes, tipografías o textos, o solicita incluirlos en su diseño, declara ser titular de los derechos correspondientes o contar con la autorización necesaria para su uso. Innova fabrica el producto a pedido y no verifica la titularidad de dicho contenido.",
      "El cliente es el único responsable frente a cualquier reclamo de terceros derivado del contenido que aportó o solicitó, y se compromete a mantener indemne a Innova por los daños, costos y gastos (incluidos honorarios legales) que dicho reclamo le ocasione.",
      "Innova podrá rechazar o cancelar un pedido cuando considere que su contenido infringe derechos de terceros, es ilegal, discriminatorio u ofensivo, o vulnera la imagen o la intimidad de personas, en especial de menores de edad. En ese caso se reintegrará la totalidad de lo abonado.",
      "Los productos que incluyen contenido de terceros se fabrican para uso personal y no comercial del cliente.",
    ],
  },
  {
    id: "precios",
    title: "Precios",
    icon: 'dollar',
    content:
      "Los precios publicados pueden actualizarse en cualquier momento. El precio aplicable es el vigente al momento de confirmar el pedido, e Innova mantiene las condiciones pactadas con los clientes que ya hayan abonado una seña o un pago parcial. Ante un error evidente en un precio publicado, Innova se comunicará con el cliente antes de iniciar la producción, y el cliente podrá aceptar el precio correcto o cancelar el pedido con el reintegro total de lo abonado.",
  },
  {
    id: "tiempos-entrega",
    title: "Tiempos de entrega",
    icon: 'clock',
    content: [
      "Los fondos personalizados tienen un tiempo estimado de producción de doce (12) días hábiles desde el cierre semanal de pedidos (viernes). Este plazo se refiere al momento en que el pedido queda listo para retirar en nuestro showroom o es entregado a la empresa de transporte, y puede variar según la demanda y las características del producto; cualquier demora será informada oportunamente al cliente. Los envíos son realizados por empresas de logística externas (Andreani, OCA, Correo Argentino, Vía Cargo, entre otras), cuyos plazos de entrega son ajenos a Innova. Ante demoras imputables a Innova que superen lo indicado en la sección «Cancelaciones y devolución de seña», el cliente podrá cancelar el pedido y recibir el reintegro total de lo abonado.",
      "Los plazos podrán extenderse por caso fortuito o fuerza mayor (por ejemplo, cortes de suministro, falta de insumos por causas ajenas a Innova o medidas de fuerza), lo que será informado al cliente.",
    ],
  },
  {
    id: "envios",
    title: "Envíos",
    icon: 'globe',
    content: [
      "Los envíos se realizan a través de la empresa de transporte elegida por el cliente y su costo está a cargo del cliente, salvo acuerdo en contrario. Innova embala cada producto de forma adecuada y le entrega al cliente el comprobante y el número de seguimiento del despacho.",
      "El cliente es responsable de que los datos de entrega sean correctos. Los reenvíos ocasionados por datos erróneos o por ausencia en el domicilio corren por su cuenta.",
      "Recomendamos revisar el paquete al momento de recibirlo. Si llega dañado o incompleto, el cliente debe informarlo dentro de las cuarenta y ocho (48) horas, con fotos del embalaje y del producto, e Innova lo acompañará en el reclamo ante la empresa de transporte.",
    ],
  },
  {
    id: "cancelaciones",
    title: "Cancelaciones y devolución de seña",
    icon: 'order-icon',
    content: [
      "Para iniciar un fondo personalizado se solicita una seña del 50% del valor total (o el 100% si el pago es con tarjeta de crédito). La seña confirma el pedido y reserva el lugar en diseño y producción. Por tratarse de productos confeccionados a medida según las especificaciones del cliente, no aplica el derecho de arrepentimiento previsto para compras a distancia (art. 1116 del Código Civil y Comercial de la Nación).",
      "Si el cliente cancela el pedido, se aplicará lo siguiente según la etapa en que se encuentre:",
      "• Antes de comenzar el diseño: se reintegra la totalidad de la seña.",
      "• Con el diseño iniciado y antes del cierre semanal de pedidos (viernes), momento en que el pedido pasa a producción: Innova retiene el 50% de la seña en concepto de trabajo de diseño y reintegra el resto. Si el cliente lo prefiere, puede conservar la seña completa como saldo a favor para un próximo pedido.",
      "• Con el pedido ya enviado a producción: Innova retiene la seña para cubrir los insumos y el trabajo realizado, y el cliente no deberá abonar el saldo. Innova podrá, a su criterio, otorgar parte de lo abonado como saldo a favor. Si lo desea, el cliente puede abonar el saldo y retirar su fondo.",
      "Si el pago fue del 100% con tarjeta de crédito, se aplica el mismo criterio y se reintegra el monto que exceda lo retenido. Los reintegros se realizan por el mismo medio de pago dentro de los diez (10) días hábiles de confirmada la cancelación.",
      "Si Innova no tiene el pedido listo para retirar en el showroom o despachado a la empresa de transporte dentro de los diez (10) días hábiles posteriores a la fecha estimada informada, por causas imputables a Innova, el cliente podrá cancelar el pedido y se le reintegrará la totalidad de lo abonado. Las demoras posteriores al despacho, propias de la empresa de transporte, no habilitan esta cancelación.",
      "Antes de producir, Innova envía el diseño al cliente para su aprobación. Una vez aprobado, no se aceptan cancelaciones ni reclamos por errores en textos, medidas, colores o imágenes que figuraban en la prueba aprobada. Las variaciones leves de color entre la pantalla y la impresión son propias del proceso.",
      "Las cancelaciones deben solicitarse por escrito a través de nuestros canales oficiales (WhatsApp o correo electrónico).",
    ],
  },
  {
    id: "arrepentimiento",
    title: "Productos en stock: derecho de arrepentimiento",
    icon: 'left',
    content: [
      "En las compras a distancia de productos en stock, el cliente puede arrepentirse dentro de los diez (10) días corridos desde que recibe el producto, sin necesidad de indicar el motivo (art. 34 de la Ley 24.240 y art. 1110 del Código Civil y Comercial de la Nación).",
      "El producto debe devolverse sin uso, en el mismo estado en que fue recibido y en su embalaje.",
      "Para ejercer este derecho, el cliente puede usar el «Botón de arrepentimiento» que figura al pie de este sitio o escribirnos por nuestros canales oficiales. Dentro de las veinticuatro (24) horas le enviaremos un código de identificación de su solicitud.",
      "IMPORTANTE: Este derecho no aplica a los fondos personalizados ni a los productos confeccionados según las especificaciones del cliente. Así lo establece el art. 1116 del Código Civil y Comercial de la Nación, que excluye del derecho de arrepentimiento a los bienes confeccionados conforme a las especificaciones suministradas por el consumidor o claramente personalizados.",
      "La razón es que estos productos se fabrican exclusivamente para cada cliente: el diseño se crea o se adapta a su pedido, y la impresión y la confección se hacen a la medida, con los textos, imágenes o colores que el cliente eligió. Una vez producidos, no pueden volver a stock ni venderse a otra persona, y el trabajo de diseño y los insumos utilizados no se pueden recuperar.",
      "Por eso, en los fondos personalizados las cancelaciones se rigen por lo indicado en la sección «Cancelaciones y devolución de seña», y los defectos de fabricación quedan cubiertos por la «Garantía». Si el cliente usa el «Botón de arrepentimiento» por un producto personalizado, Innova le responderá igualmente dentro de las veinticuatro (24) horas para informarle cómo continuar.",
    ],
  },
  {
    id: "tiempo-retiro",
    title: "Tiempo para retirar los productos",
    icon: 'calendar',
    content: [
      "Cuando el producto esté listo, Innova avisará al cliente por escrito y el cliente contará con quince (15) días corridos para retirarlo. Si no lo retira, Innova le enviará un segundo aviso por escrito con un plazo adicional de cinco (5) días hábiles.",
      "Si el producto se abonó con seña y no es retirado dentro de esos plazos, Innova podrá disponer del producto y aplicar la seña a cubrir los costos de producción, sin reintegro.",
      "Si el producto se abonó en su totalidad, quedará a disposición del cliente. Pasados treinta (30) días corridos desde el primer aviso, Innova podrá cobrar un costo de guarda.",
      "Estos plazos podrán extenderse si el cliente se comunica con Innova dentro de ellos y justifica una causa de fuerza mayor que le impida retirar el producto.",
    ],
  },
  {
    id: "garantia",
    title: "Garantía",
    icon: 'award',
    content: [
      "Todos los productos de Innova son revisados antes de su entrega y cuentan con la garantía legal de seis (6) meses por defectos de fabricación, contados desde la entrega (art. 11 de la Ley 24.240). Para hacer uso de la garantía, el cliente deberá presentar el comprobante de compra.",
      "Los daños visibles o faltantes ocasionados durante el transporte se rigen por lo indicado en la sección «Envíos».",
      "La garantía no cubre daños ocasionados por mal uso, manipulación incorrecta, humedad, golpes u otros factores externos, ni el desgaste propio del uso normal.",
      "Por tratarse de productos impresos y confeccionados a medida, se admite una tolerancia de hasta ±5 cm en cada lado y leves variaciones de color entre lo que se ve en pantalla y la impresión. Estas diferencias no constituyen defectos.",
    ],
  },
  {
    id: "origen-fondos",
    title: "Origen de los fondos",
    icon: 'banknote',
    content:
      "El cliente declara que los fondos utilizados para realizar cualquier operación con Innova provienen de actividades lícitas y están debidamente justificados conforme a las normativas legales vigentes. Innova se reserva el derecho de requerir información adicional sobre el origen del dinero si lo considera necesario.",
  },
  {
    id: "uso-imagenes",
    title: "Uso de imágenes",
    icon: 'image',
    content:
      "Innova podrá utilizar imágenes de productos terminados y montajes realizados para su promoción en redes sociales, en este sitio o en material publicitario. Si dichas imágenes incluyen personas identificables, se solicitará la debida autorización. Si el cliente no desea que se publiquen las imágenes de su pedido, puede indicarlo e Innova respetará su decisión.",
  },
  {
    id: "privacidad",
    title: "Privacidad y datos personales",
    icon: 'list-icon',
    content: [
      "Los datos personales que nos brindás se usan únicamente para gestionar tu pedido, el envío y la atención posterior. No se venden ni se ceden a terceros, salvo a las empresas de transporte y medios de pago necesarios para completar la operación, o por obligación legal.",
      "Este sitio utiliza cookies y herramientas de medición (Google Analytics y el Píxel de Meta) para analizar el tráfico y mejorar nuestros anuncios. Podés bloquearlas desde la configuración de tu navegador.",
      "Podés solicitar el acceso, la rectificación o la eliminación de tus datos a través de nuestros canales oficiales.",
      "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
    ],
  },
  {
    id: "titular",
    title: "Datos del titular y reclamos",
    icon: 'file',
    content: [
      ...(TITULAR.razonSocial ? [`Razón social: ${TITULAR.razonSocial}`] : []),
      ...(TITULAR.cuit ? [`CUIT: ${TITULAR.cuit}`] : []),
      `Domicilio: ${TITULAR.domicilio}`,
      `Contacto: ${TITULAR.email} · WhatsApp ${TITULAR.whatsapp}`,
      "Para consultas o reclamos podés escribirnos por nuestros canales oficiales. También podés presentar un reclamo ante Defensa de las y los Consumidores desde el enlace que figura al pie de este sitio.",
      "Estos términos se rigen por las leyes de la República Argentina. Innova puede actualizarlos; los cambios rigen para los pedidos confirmados a partir de su publicación.",
    ],
  },
]

export default function TerminosYCondiciones() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow" style={{ background: 'var(--surface-2)' }}>
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-20 lg:px-8">
          <div className="lg:grid lg:grid-cols-3 lg:gap-8">
            <div>
              {/* Era un <h2>: la página quedaba sin H1, el mismo defecto que §C.2 corrigió en
                  /design-catalog y /preguntas-frecuentes. El heading es propio de esta página,
                  así que no hay componente compartido que se rompa. */}
              <h1 className="text-3xl font-extrabold" style={{ color: 'var(--ink)' }}>Términos y Condiciones</h1>
              <p className="mt-4 text-lg" style={{ color: 'var(--ink-soft)' }}>
                Información importante sobre nuestras políticas y procedimientos.
              </p>
              <p className="mt-2 text-sm" style={{ color: 'var(--ink-faint)' }}>
                Última actualización: {LAST_UPDATED}
              </p>
              <div className="mt-6 space-y-4">
                <nav className="space-y-1 sticky top-20">
                  {sections.map((section) => (
                    <Link
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                      style={{ color: 'var(--ink-soft)' }}
                    >
                      <Image
                        aria-hidden
                        src={`svg/${section.icon}.svg`}
                        alt={`${section.icon} icon`}
                        className="flex-shrink-0 -ml-1 mr-3 h-5 w-5"
                        width={20}
                        height={20}
                      />
                      <span className="truncate">{section.title}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-2">
              <div className="space-y-12">
                {sections.map((section) => (
                  <div key={section.id} id={section.id} className="scroll-mt-20">
                    <div className="shadow overflow-hidden sm:rounded-lg" style={{ background: 'var(--surface)' }}>
                      <div className="px-4 py-5 sm:px-6 flex items-center">
                        <Image
                          aria-hidden
                          src={`svg/${section.icon}.svg`}
                          alt={`${section.icon} icon`}
                          className="flex-shrink-0 mr-3 h-6 w-6"
                          width={24}
                          height={24}
                        />
                        <h2 className="text-lg leading-6 font-medium" style={{ color: 'var(--ink)' }}>{section.title}</h2>
                      </div>
                      <div className="px-4 py-5 sm:p-6 space-y-3" style={{ borderTop: '1px solid var(--line)' }}>
                        {[section.content].flat().map((paragraph) => (
                          <p key={paragraph} className="text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2"
                  style={{ background: 'var(--accent)' }}
                >
                  Volver al inicio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
