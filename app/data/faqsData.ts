import { absoluteUrl } from "@/app/lib/siteUrl";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  link?: string 
};

export type FaqCategory = {
  id: string;
  title: string;
  items: FaqItem[];
};

// Mobile-first friendly dataset for FAQs
export const faqCategories: FaqCategory[] = [
  {
    id: "general",
    title: "Generales",
    items: [
      {
        id: "innova",
        question: "¿Qué es Innova?",
        answer:
          "En **Innova Backdrops** nos dedicamos al diseño y fabricación de fondos fotográficos (backdrops), props e insumos para fotógrafos, productores y decoradores de eventos.",
      },
      {
        id: "prices",
        question: "¿Precios y medidas?",
        answer:
          "Consultá todas las opciones y precios actualizados en 👉 {1}",
        link: "https://innova54.com/prices"
      },
      {
        id: "time",
        question: "¿Tiempo de producción?",
        answer:
          "Fondos personalizados: **12 días hábiles** desde el **cierre de pedidos (viernes)**, listos para retirar en el showroom o despachar. El tiempo de envío depende de la empresa de transporte.",
      },
      {
        id: "where",
        question: "¿Dónde están ubicados?",
        answer:
          "Showroom en **Av. San Martín 1777 PB B, Vicente López, Bs. As.** con **turno previo**.",
      },
      {
        id: "shippingAR",
        question: "¿Hacen envíos en Argentina?",
        answer:
          "Sí, a todo el país con **Andreani, OCA, Correo Argentino y Vía Cargo**.",
      },
    ],
  },
  {
    id: "products",
    title: "Fondos y Pisos",
    items: [
      {
        id: "standar_fluo",
        question: "¿Cuál es la diferencia entre fondo estándar y fluo?",
        answer:
          "Los **fondos Fluo** usan tintas fluorescentes que brillan con **luz negra o luces de colores**, creando un efecto neón único. Los **estándar** mantienen tonos naturales, ideales para retratos clásicos.",
      },
      {
        id: "floor",
        question: "¿Fabrican fondos de piso?",
        answer:
          "Sí, fabricamos fondos de piso en material de simil de neoprene, diferentes medidas y diseños.",
      },
      {
        id: "materiales",
        question: "¿De qué material son los backdrops?",
        answer:
          "Fabricados en **tela premium**, no reflejan la luz y evitan arrugas marcadas. Pensados para **uso fotográfico profesional**.",
      },
      {
        id: "limpieza",
        question: "¿Cómo se limpian y almacenan?",
        answer:
          "Podés lavarlos en **ciclo delicado** o limpiarlos con **paño húmedo**. Guardalos **doblados, extendidos o enrollados** sin problema.",
      }, 
    ]   
  },
  {
    id: "pagos",
    title: "Pagos",
    items: [
      {
        id: "wayToPay",
        question: "¿Cómo es la modalidad de pago?",
        answer:
          "Podés abonar con una **seña del 50%** al confirmar tu pedido y el **saldo al momento de la entrega**. Si pagás con **tarjeta de crédito**, el pago es del **100% al confirmar**.",
      },
      {
        id: "metodos",
        question: "¿Qué métodos de pago aceptan?",
        answer:
          "Aceptamos **tarjetas de crédito y débito (1 pago)**, **transferencias bancarias** y **efectivo en nuestro showroom**.",
      },
      {
        id: "cancelacion",
        question: "¿Puedo cancelar mi pedido?",
        answer:
          "Sí. Si todavía no empezamos el diseño, te devolvemos la **seña completa**. Si el diseño o la producción ya comenzaron, se retiene total o parcialmente la seña para cubrir el trabajo realizado. Consultá el detalle 👉 {1}",
        // URL absoluta: JSON-LD y /llms.txt sustituyen `{1}` por el link como texto plano.
        link: absoluteUrl("/terminos-y-condiciones#cancelaciones"),
      },
      {
        id: "devolucion-stock",
        question: "¿Puedo devolver un producto en stock?",
        answer:
          "Sí, tenés **10 días corridos** desde que lo recibís para arrepentirte, sin uso y en su embalaje. Los fondos personalizados no tienen devolución por arrepentimiento. Consultá el detalle 👉 {1}",
        link: absoluteUrl("/terminos-y-condiciones#arrepentimiento"),
      },
    ],
  },
  {
    id: "soporte",
    title: "Soporte",
    items: [
      {
        id: "contacto",
        question: "¿Cómo puedo contactarlos?",
        answer:
          "Escribinos por WhatsApp y con gusto atenderemos cualquier duda o consulta",
      },
    ],
  },
];


