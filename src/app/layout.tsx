import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'Silsilah Keluarga',
  description: 'Catat dan jelajahi pohon silsilah keluarga Anda',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#F5EDD8',
              color: '#1A1208',
              border: '1px solid rgba(139,94,60,0.2)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#4A7C59', secondary: '#F5EDD8' } },
            error:   { iconTheme: { primary: '#c0392b', secondary: '#F5EDD8' } },
          }}
        />
      </body>
    </html>
  )
}
