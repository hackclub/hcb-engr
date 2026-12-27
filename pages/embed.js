import { posts } from '../content'
import Cookies from 'js-cookie'
import Head from 'next/head'
import { useEffect } from 'react'
import { StringParam, useQueryParam } from 'use-query-params'

// Keep the post bodies and their images out of the widget's client bundle.
export function getStaticProps() {
  const latest = posts
    .slice(-3)
    .reverse()
    .map(({ meta }) => ({
      slug: meta.slug,
      title: meta.title.replace(/^\p{Extended_Pictographic}\S*\s+/u, ''),
      date: meta.date.toISOString(),
      dateLabel: meta.date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC'
      })
    }))

  return { props: { latest } }
}

export default function Embed({ latest }) {
  const [theme] = useQueryParam('theme', StringParam)

  useEffect(() => {
    if (!Cookies.get('initialVisit')) Cookies.set('initialVisit', Date.now())
    if (latest.length) Cookies.set('lastPostVisit', latest[0].slug)
  }, [latest])

  return (
    <>
      <Head>
        <title>What's new on HCB</title>
      </Head>
      <main data-theme={theme}>
        {latest.map(({ slug, title, date, dateLabel }) => (
          <a key={slug} href={`/posts/${slug}`} target="_blank" rel="noopener">
            {title}
            <time dateTime={date}>{dateLabel}</time>
          </a>
        ))}
        {!latest.length && <p>No posts yet</p>}
      </main>
      <style jsx>{`
        main {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          font:
            500 14px/20px system-ui,
            sans-serif;
          color: #1f2937;
          background: #fff;
        }

        main[data-theme='dark'] {
          color: #e1e6ed;
          background: #252429;
        }

        @media (prefers-color-scheme: dark) {
          main:not([data-theme='light']) {
            color: #e1e6ed;
            background: #252429;
          }
        }

        a {
          flex: 1 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 3px;
          padding: 10px 16px;
          color: inherit;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        a + a {
          border-top: 1px solid rgba(128, 128, 128, 0.2);
        }

        a:hover,
        a:focus-visible {
          background: rgba(128, 128, 128, 0.1);
        }

        a:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: -3px;
        }

        time {
          font:
            400 13px/18px system-ui,
            sans-serif;
          opacity: 0.7;
        }
      `}</style>
    </>
  )
}
