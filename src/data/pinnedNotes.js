export const PINNED_NOTES = {
  'start-here': {
    id: 'start-here',
    folderId: 'pinned',
    emoji: '📌',
    title: 'start here',
    dateShort: 'Dec 21, 2026',
    timestamp: 'Updated December 21, 2026',
    preview: "hi, i'm priyam. founding growth generalist @ stimuler in bengaluru.",
    blocks: [
      { type: 'p', text: "hi, i'm priyam." },
      {
        type: 'p',
        parts: [
          { text: 'founding growth generalist at ' },
          { text: '@stimuler', href: 'https://stimuler.tech' },
          { text: ' (20M+ downloads), based in bengaluru.' },
        ],
      },
      { type: 'h2', text: 'at stimuler' },
      {
        type: 'ul',
        items: [
          [
            {
              text: 'owning india growth end-to-end: organic ugc, meta paid creatives, onboarding & paywall experiments, partnerships, and internal ai ops',
            },
          ],
          [
            { text: 'scaled our india organic ugc engine to ' },
            { text: '1B+ views this year (200M-250M+/mo)', bold: true },
            { text: ' with a handful of creators' },
          ],
          [
            { text: 'drove ' },
            { text: '10x installs', bold: true },
            { text: ' and ' },
            { text: '12x more purchases', bold: true },
            { text: ' vs feb 2026 (3.5x organic revenue in 3 months)' },
          ],
          [
            {
              text: 'doubled weekly meta paid creative output with 50% less effort while staying roas positive',
            },
          ],
        ],
      },
      { type: 'h2', text: 'writing' },
      {
        type: 'ul',
        items: [
          [
            { text: 'why your ugc videos die', noteId: 'why-your-ugc-videos-die' },
            { text: " - applying eugene schwartz's 4 stages of awareness to short-form ugc" },
          ],
          [
            {
              text: '< ₹10L to ₹1.2Cr+/mo in india: why reach ≠ growth',
              noteId: 'reach-vs-growth',
            },
            { text: ' - turning organic reach into real subscription revenue' },
          ],
        ],
      },
      { type: 'h2', text: 'elsewhere' },
      {
        type: 'p',
        parts: [
          { text: 'x', href: 'https://x.com/priii_io' },
          { text: ' · ' },
          { text: 'linkedin', href: 'https://www.linkedin.com/in/priyam-tahabilder' },
          { text: ' · ' },
          { text: 'instagram', href: 'https://www.instagram.com/priii.io/' },
          { text: ' · ' },
          { text: 'email', href: 'mailto:pritahabilder@gmail.com' },
          { text: ' · ' },
          { text: 'book 30m', href: 'https://calendar.app.google/uVhDQb1eS27WYugL8' },
        ],
      },
      {
        type: 'p',
        muted: true,
        text: 'past work (bingelabs, neurix, earlier) lives in the work folder on the left.',
      },
    ],
  },

  'find-me': {
    id: 'find-me',
    folderId: 'pinned',
    emoji: '🔗',
    title: 'find me',
    dateShort: 'Dec 14, 2026',
    timestamp: 'December 14, 2026 at 10:25 AM',
    preview: 'x, linkedin, instagram, email, and calendar.',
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
        ],
      },
    ],
  },
}
