import React from 'react'
import '../styles/globals.css'
import { LanguageProvider } from '@/components/LanguageContext'

export const metadata = {
  title: 'Local AI Assistant',
  description: 'Your private AI chatbot powered by RAG - 100% offline',
}

const layout = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}

export default layout
