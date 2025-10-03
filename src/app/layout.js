import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display:'swap',
  variable: '--font-inter'
})

const poppins = Poppins({
  weight:'600',
  subsets: ['latin'],
  display:'swap',
  variable: '--font-poppins'
})

export const metadata = {
  title: "NFTBoost | Explore o universo dos Colecionáveis Unicos",
  description: "Projeto Criado para Codeboost",
};

export default function RootLayout({ children }) {
return (
  <html lang="pt-Br" className='font-inter'>
  <body className={`${inter.variable} ${poppins.variable} font-inter `}>{children}</body>
  </html>
)
}