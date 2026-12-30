import './globals.css'
import './fonts.css'
import { Inter, Marcellus } from 'next/font/google'
import Script from 'next/script'
import type { Metadata } from 'next'
import WhatsAppFloat from './components/WhatsAppFloat'
import { SelectedSizeProvider } from './context/SelectedSizeContext'
import { CartProvider } from './context/CartContext'
import CartBar from './components/cart/CartBar'
import CartDrawer from './components/cart/CartDrawer'
import { SITE_URL } from './lib/siteUrl'
import JsonLd, { organizationSchema, webSiteSchema } from './components/JsonLd'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
})

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-marcellus',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Innova - Fondos Fotográficos y Backdrops para Fotógrafos, eventos y marcas',
    template: '%s | Innova',
  },
  description: 'Fondos fotográficos (backdrops) y props para crear una experiencia de otro nivel. Diseños exclusivos para fotógrafos y decoradores, con envíos a Argentina y otros países.',
  openGraph: {
    siteName: 'Innova',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Innova — Fondos Fotográficos y Backdrops para Fotógrafos, eventos y marcas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        {/* Verificación del dominio en Meta Business. Va literal en <head> (no en `metadata`, que Next puede
            enviar por streaming fuera del head). No borrar: Meta la vuelve a comprobar. */}
        <meta name="facebook-domain-verification" content="qnzyfesousw60rw2y0ape9d8ydx5p3" />

        {/* Preconnect a dominios externos para reducir latencia */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Google Analytics */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-EZ8J02VNPE"></Script>
        <Script id='google-analytics'>
          {
          `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // /pedido/<clave>: la clave es la llave del pedido (da acceso a los datos del cliente),
            // así que nunca sale en la URL que recibe Analytics.
            var pedido = location.pathname.indexOf('/pedido/') === 0;
            gtag('config', 'G-EZ8J02VNPE', pedido ? { page_location: location.origin + '/pedido', page_path: '/pedido' } : {});
          `
          }
        </Script>
        {/* Meta Pixel Facebook */}
        <Script id='meta-pixel'>
          {
          `// El Pixel manda la URL completa en cada evento y no se puede tapar: en /pedido no se carga.
          if (location.pathname.indexOf('/pedido/') !== 0) {
          !function(f,b,e,v,n,t,s) {
          if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2037570953478682');
          fbq('track', 'PageView');
          }
          `}
        </Script>
        {/* End Meta Pixel Facebook */}

        {/* Datos estructurados de sitio, presentes en todas las rutas */}
        <JsonLd data={organizationSchema()} />
        <JsonLd data={webSiteSchema()} />
      </head>
      <body
        className={`${inter.className} ${marcellus.variable}`}
         cz-shortcut-listen="true"
      >
        {/* Meta Pixel noscript fallback - img nativo (no next/image) para tracking */}
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2037570953478682&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <SelectedSizeProvider>
          <CartProvider>
            {children}
            <WhatsAppFloat />
            <CartBar />
            <CartDrawer />
          </CartProvider>
        </SelectedSizeProvider>
      </body>
    </html>
  );
}
