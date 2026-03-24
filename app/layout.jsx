import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata = {
  title: 'Understanding Astrelo',
  description: 'A deep dive into the architecture and code behind Astrelo — the AI-powered GTM intelligence platform.',
}

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap()

  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head faviconGlyph="🔭" />
      <body>
        <Layout
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/astrelo/astrelo-app-dev/tree/main/book"
          sidebar={{ defaultMenuCollapseLevel: 1 }}
          darkMode
          navbar={
            <Navbar
              logo={<span style={{ fontWeight: 700 }}>🔭 Understanding Astrelo</span>}
            />
          }
          footer={<Footer>MIT {new Date().getFullYear()} © Astrelo</Footer>}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
