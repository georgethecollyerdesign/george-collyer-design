import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import { getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'George Collyer Design',
  description: 'Architectural design and planning for homes in Thames Ditton and across Elmbridge.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Inter:wght@400;500&display=swap"
        />
      </head>
      <body>
        <div className="site">
          <div className="wrap">
            <header className="header">
              <a className="brand" href="/">George Collyer Design</a>
              <Nav />
            </header>
          </div>
          <main className="wrap">{children}</main>
          <footer className="wrap footer">
            <span>{settings.footerLine || 'George Collyer, trading as George Collyer Design · Thames Ditton, Surrey'}</span>
            <span style={{ display: 'flex', gap: 20 }}>
              {settings.instagram ? <a href={settings.instagram}>Instagram</a> : null}
              <span>© {new Date().getFullYear()}</span>
            </span>
          </footer>
        </div>
      </body>
    </html>
  )
}
