const PORTFOLIO_URL = 'https://priyamtahabilder.in'

export const PINNED_NOTES = {
  'start-here': {
    id: 'start-here',
    folderId: 'pinned',
    emoji: '📌',
    title: 'start here',
    dateShort: 'Dec 10, 2026',
    timestamp: 'December 10, 2026 at 12:30 PM',
    preview: "hi, i'm priyam. founding growth generalist @ stimuler in bengaluru.",
    blocks: [
      { type: 'p', text: "hi, i'm priyam." },
      {
        type: 'p',
        text: 'founding growth generalist at stimuler, based in bengaluru. this is the plain-text version of my corner on the internet: no animations, no audio, just notes.',
      },
      { type: 'h2', text: 'what i do' },
      {
        type: 'ul',
        items: [
          [
            { text: 'currently owning india growth at ' },
            { text: '@stimuler', href: 'https://stimuler.tech' },
            { text: ' (organic ugc, meta paid creatives, onboarding experiments, partnerships, and internal ai ops)' },
          ],
          [
            { text: 'spent three years at ' },
            { text: '@bingelabs', href: 'https://bingelabs.in' },
            { text: ' building organic content systems for founders, vcs, and consumer brands' },
          ],
          [
            { text: 'did a summer stint at ' },
            { text: '@neurix', href: 'https://neurixhq.com' },
            { text: " in the founder's office working on b2b enterprise ai gtm" },
          ],
          [
            { text: 'started writing scripts and recording voiceovers at 15, studied statistics in delhi and digital business in lucknow' },
          ],
          [
            { text: 'origin arc: barasat (kolkata) -> new delhi -> lucknow -> bengaluru' },
          ],
        ],
      },
      { type: 'h2', text: 'two versions of this site' },
      {
        type: 'ul',
        items: [
          [{ text: 'priyam.fyi (you are here): fast, readable, zero distractions' }],
          [
            { text: 'priyamtahabilder.in', href: PORTFOLIO_URL },
            { text: ': the full interactive cassette deck portfolio if you want visuals and sound' },
          ],
        ],
      },
      {
        type: 'p',
        muted: true,
        parts: [
          { text: 'want to talk? jump to ' },
          { text: 'find me', noteId: 'find-me' },
          { text: ' or grab 30 minutes ' },
          { text: 'on my calendar', href: 'https://calendar.app.google/uVhDQb1eS27WYugL8' },
          { text: '.' },
        ],
      },
    ],
  },

  'find-me': {
    id: 'find-me',
    folderId: 'pinned',
    emoji: '🔗',
    title: 'find me',
    dateShort: 'Dec 10, 2026',
    timestamp: 'December 10, 2026 at 12:25 PM',
    preview: 'x, linkedin, instagram, email, calendar, and the interactive site.',
    blocks: [
      {
        type: 'p',
        text: "best places to reach me or keep tabs on what i'm working on.",
      },
      {
        type: 'ul',
        items: [
          [
            { text: 'x', href: 'https://x.com/priii_io' },
            { text: " - thinking out loud on consumer growth, content systems, and whatever i'm tinkering with" },
          ],
          [
            { text: 'linkedin', href: 'https://www.linkedin.com/in/priyam-tahabilder' },
            { text: ' - the slightly more buttoned-up version of this page' },
          ],
          [
            { text: 'instagram', href: 'https://www.instagram.com/priii.io/' },
            { text: ' - street frames, motorcycles, and occasional bengaluru life' },
          ],
          [
            { text: 'email', href: 'mailto:pritahabilder@gmail.com' },
            { text: ' - fastest way to reach me for anything real' },
          ],
          [
            { text: 'book 30m', href: 'https://calendar.app.google/uVhDQb1eS27WYugL8' },
            { text: ' - skip the scheduling ping-pong and grab a slot' },
          ],
          [
            { text: 'priyamtahabilder.in', href: PORTFOLIO_URL },
            { text: ' - the interactive portfolio with a working cassette deck' },
          ],
        ],
      },
    ],
  },
}
