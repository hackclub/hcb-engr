import { posts } from '../content'
import Cookies from 'js-cookie'
import Head from 'next/head'
import { useEffect } from 'react'
import { StringParam, useQueryParam } from 'use-query-params'

// Keep the post bodies and their images out of the widget's client bundle.
export function getStaticProps() {
  const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
  const latest = posts
    .slice(-3)
    .reverse()
    .map(({ meta }) => {
      const first = segmenter.segment(meta.title).containing(0).segment
      const emoji = /\p{Extended_Pictographic}/u.test(first) ? first : ''
      return {
        slug: meta.slug,
        emoji: emoji || '📰',
        title: meta.title.slice(emoji.length).trimStart(),
        date: meta.date.toISOString(),
        dateLabel: meta.date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC'
        })
      }
    })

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
        {latest.map(({ slug, emoji, title, date, dateLabel }) => (
          <a key={slug} href={`/posts/${slug}`} target="_blank" rel="noopener">
            <span className="emoji" aria-hidden="true">
              {emoji}
            </span>
            <span>
              {title}
              <time dateTime={date}>{dateLabel}</time>
            </span>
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
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr);
          align-items: center;
          gap: 12px;
          padding: 6px 16px;
          color: inherit;
          text-decoration: none;
          overflow-wrap: anywhere;
          text-wrap: pretty;
        }

        .emoji {
          display: grid;
          place-items: center;
          height: 34px;
          border-radius: 10px;
          background: rgba(236, 55, 80, 0.14);
          font-size: 18px;
        }

        a:nth-child(2) .emoji {
          background: rgba(0, 185, 135, 0.16);
        }

        a:nth-child(3) .emoji {
          background: rgba(255, 173, 25, 0.2);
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
          display: block;
          margin-top: 3px;
          font:
            400 13px/18px system-ui,
            sans-serif;
          opacity: 0.7;
        }
      `}</style>
    </>
  )
}
