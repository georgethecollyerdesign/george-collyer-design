import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import { getSettings } from '@/lib/data'
import { logoLetterBounds } from '@/lib/logo'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    title: 'George Collyer Design',
    description: 'Architectural design and planning for homes in Thames Ditton and across Elmbridge.',
    // Keep the site out of Google while it's under construction.
    robots: settings.underConstruction ? { index: false, follow: false } : undefined,
    icons: settings.iconImage || settings.logo ? { icon: '/icon.png', apple: '/apple-icon.png' } : undefined,
  }
}

// Shows the real site inside the editor, or to anyone who has opened the site once with ?preview on the end.
// ?nopreview switches that back off.
const previewScript = `(function(){try{var p=new URLSearchParams(location.search);if(p.has('preview'))localStorage.setItem('gcd-preview','1');if(p.has('nopreview'))localStorage.removeItem('gcd-preview');if(window.self!==window.top||localStorage.getItem('gcd-preview')==='1'){document.documentElement.classList.add('uc-off')}}catch(e){}})();`

// The name, followed by the logo if one has been uploaded in Site settings.
// The logo is sized and placed so its lettering runs from the baseline to the top of the capitals.
function Brand({ logo }: { logo?: string | null }) {
  const { top, bottom } = logoLetterBounds(logo)
  return (
    <a className={logo ? 'brand has-logo' : 'brand'} href="/">
      <span>George Collyer Design</span>
      {logo ? (
        <img
          className="logo"
          src={logo}
          alt=""
          aria-hidden="true"
          style={{ ['--lt' as any]: top.toFixed(4), ['--lb' as any]: bottom.toFixed(4) }}
        />
      ) : null}
    </a>
  )
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  return (
    <html lang="en-GB" className={settings.underConstruction ? 'uc-on' : undefined} suppressHydrationWarning>
      <head>
        {settings.underConstruction ? <script dangerouslySetInnerHTML={{ __html: previewScript }} /> : null}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Inter:wght@400;500&display=swap"
        />
      </head>
      <body>
        {settings.underConstruction ? (
          <section className="holding" aria-label="Under construction">
            <Brand logo={settings.logo} />
            <div className="holding-body">
              <p>{settings.constructionMessage || 'New website coming soon.'}</p>
              {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : null}
            </div>
            <div className="holding-foot">{settings.footerLine || 'George Collyer, trading as George Collyer Design · Thames Ditton, Surrey'}</div>
          </section>
        ) : null}
        <div className="site">
          <div className="wrap">
            <header className="header">
              <Brand logo={settings.logo} />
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
