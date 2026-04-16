import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css"

export const metadata: Metadata = {
  title: 'Barbearia Nobre',
  description: 'Tradição desde 1992'
}

export default function RootLayout  ({
   children, 
  }: {children: React.ReactNode}) {
   return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
   )
  }
