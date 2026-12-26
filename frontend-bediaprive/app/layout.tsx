import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter,Viaoda_Libre

 } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { PackageProvider } from '@/contexts/PackageContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const carla = localFont({
  src: '../public/fonts/Nt Carla Lauren Demo.otf',
  variable: '--font-carla',
  weight: '400',
  display: 'swap',
})
const viaoda = Viaoda_Libre({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-viaoda',
  display: 'swap',
})

const euclid = localFont({
  src: [
    {
      path: "../public/fonts/Euclid Circular A Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Euclid Circular A Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Euclid Circular A Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Euclid Circular A SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Euclid Circular A Bold.ttf",
      weight: "700",
      style: "normal",
    },

    // Italics
    {
      path: "../public/fonts/Euclid Circular A Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Euclid Circular A Medium Italic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Euclid Circular A SemiBold Italic.ttf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/fonts/Euclid Circular A Bold Italic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: 'Bedia Privé',
    template: '%s | Bedia Privé',
  },
  description: 'The World’s First Luxury Clay & Dine',
    icons: {
    icon: '/logo-fav.svg',
    shortcut: '/logo-fav.svg',
    apple: '/logo-fav.svg',
  },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={` ${carla.variable} ${viaoda.variable} ${euclid.variable} font-sans`}>
        <PackageProvider>
          {children}
        </PackageProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-11435551544"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-11435551544');
          `}
        </Script>
      </body>
    </html>
  )
}


