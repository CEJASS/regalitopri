import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'

import './globals.css'

const _playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})
const _inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Feliz San Valentin',
  description: 'una pagina para mi mejor amiga, pri uchiha la persona que mas quiero en este mundo',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body
        className={`${_playfair.variable} ${_inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
