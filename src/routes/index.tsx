import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: SITE_NAME },
      { name: 'description', content: SITE_DESCRIPTION },
      { property: 'og:title', content: SITE_NAME },
      { property: 'og:description', content: SITE_DESCRIPTION },
      { property: 'og:url', content: `${SITE_URL}/` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  }),
  component: Home,
})

function toggleTheme() {
  const root = document.documentElement
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  root.setAttribute('data-theme', next)
  try {
    localStorage.setItem('theme', next)
  } catch {}
}

// Prerendered with the build year, then corrected to the visitor's current year in the browser.
function CurrentYear() {
  const [year, setYear] = useState(new Date().getFullYear())
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <>{year}</>
}

function Home() {
  return (
    <main>
      <div className="top">
        <h1>
          Ground<em>100</em> Industries
        </h1>
        <button
          className="toggle"
          type="button"
          aria-label="Switch theme"
          title="Switch theme"
          onClick={toggleTheme}
        />
      </div>

      <p>We build and operate technology companies.</p>

      <p>
        <a href="https://relaystack.io">Relaystack</a> is an AI execution platform that helps
        professionals and businesses get work done with AI agents.
      </p>

      <p>
        <a href="https://lampstand.io">Lampstand</a> helps organisations adopt AI well, through
        training, strategy and implementation.
      </p>

      <p>More will follow.</p>

      <p className="quiet">
        The name comes from the Parable of the Sower, where seed that fell on good ground brought
        forth a hundredfold.
      </p>

      <p>
        Get in touch at{' '}
        <a href="mailto:hello@ground100industries.com">hello@ground100industries.com</a>
      </p>

      <footer>&copy; <CurrentYear /> Ground100 Industries</footer>
    </main>
  )
}
