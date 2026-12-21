const IMG_BASE = '/blogs/why-your-ugc-videos-die'

export const WRITING_NOTES = {
  'why-your-ugc-videos-die': {
    id: 'why-your-ugc-videos-die',
    folderId: 'writing',
    emoji: '🎯',
    title: 'why your ugc videos die',
    dateShort: 'Dec 21, 2026',
    timestamp: 'December 21, 2026',
    coverImage: `${IMG_BASE}/00-cover.jpg`,
    coverAlt: 'Abstract concentric wave and red horizon cover for why your ugc videos die',
    preview:
      'stages of awareness for short-form ugc: how to hit 200M+ monthly views without blaming the creator.',
    blocks: [
      {
        type: 'meta',
        parts: [{ text: 'stages of awareness · short-form ugc · ~6 min read' }],
      },
      {
        type: 'p',
        text: 'when people ask how i cracked ugc, they usually expect a secret hook template or some viral editing hack.',
      },
      {
        type: 'p',
        italic: true,
        text: 'for context: this is the exact framework i used at Stimuler to hit 200M+ monthly organic views with a handful of creators in india. got 10x installs, and 12x more purchases vs feb 2026.',
      },
      {
        type: 'p',
        parts: [
          { text: 'copying hooks is a quick shortcut, sure, but ' },
          { text: 'not a real strategy.', bold: true },
        ],
      },
      {
        type: 'p',
        parts: [
          { text: "i've legit seen people run the exact same content piece with the " },
          { text: 'same', italic: true },
          {
            text: " few hooks to all audiences, be it the ones who have never heard of their problem, or people who are already using a competitor's product. it's like serving an oats bowl when they ordered a pizza.",
          },
        ],
      },
      {
        type: 'p',
        text: 'then they blame the creator for not warming up the account well, or call the edit a dud.',
      },
      {
        type: 'p',
        text: 'the missing layer is almost always stages of awareness.',
      },
      {
        type: 'image',
        src: `${IMG_BASE}/01-eugene-schwartz.jpg`,
        alt: 'Eugene Schwartz in the 1960s',
        caption: 'Eugene Schwartz, 1960s. Source: Medium',
      },
      {
        type: 'p',
        parts: [
          { text: 'eugene schwartz', bold: true },
          {
            text: ' coined this back in the 60s for print copy, but it maps 1:1 to short-form ugc today. on reels and tiktok, your first 3 seconds (hook + visual format) is your targeting. whoever stops scrolling tells the algorithm who to push the video to next.',
          },
        ],
      },
      {
        type: 'p',
        text: "every person scrolling past your creator sits in one of four buckets. your hook, your format, and when you show the product have to match the bucket they're actually in.",
      },

      { type: 'h2', text: '1. problem unaware' },
      { type: 'subhead', text: "they don't even know they have a problem yet." },
      {
        type: 'image',
        src: `${IMG_BASE}/02-chill-guy.jpg`,
        alt: 'Chill Guy standing calmly in a field',
        caption: 'they just chilling',
      },
      {
        type: 'p',
        text: "this is the hardest audience to convert, and the biggest pool of eyeballs on cold feeds. if your creator opens holding the product or demoing features like a street hawker, people swipe away in half a second because you're selling a fix to something they never even cared about.",
      },
      {
        type: 'p',
        text: "your job here is to surface a friction they've accepted as normal, and have been living with without solving it.",
      },
      {
        type: 'p',
        parts: [
          { text: 'look at how ' },
          { text: 'oura', bold: true },
          {
            text: ' took over reels and tiktok. nobody outside pro athletes woke up in 2019 caring about hrv and recovery scores. what actually blew it up was creators posting videos like "my ring told me i was stressed at brunch" or "my ring caught my fever two days before i felt sick." people had to realize invisible sleep and recovery drops WERE a measurable problem before anyone cared about wearing a smart ring.',
          },
        ],
      },
      {
        type: 'image',
        src: `${IMG_BASE}/03-oura-grid.jpg`,
        alt: 'Grid of viral Oura Ring short-form UGC videos',
        caption: 'oura showed what people were missing',
      },
      {
        type: 'callout',
        label: 'ugc formats that work here:',
        text: 'street interviews, relatable skits, day-in-the-life clips, weird stats, disguised storytimes.',
      },
      {
        type: 'callout',
        label: 'the rule:',
        text: 'keep the product out of the first half of the video. earn the right to stay in their feed first, then bridge to the problem.',
      },

      { type: 'h2', text: '2. problem aware (solution unaware)' },
      {
        type: 'subhead',
        text: "they know the pain, they feel it deeply. they just don't know a fix like yours exists.",
      },
      {
        type: 'image',
        src: `${IMG_BASE}/04-this-is-fine.jpg`,
        alt: 'This is fine dog sitting in a burning room',
      },
      {
        type: 'p',
        text: "these people can't shut up about the problem. their friends and family are tired of them whining about it. they just assume it's a normal part of life, or they're hacking around it with something worse, inefficient, expensive, or exhausting.",
      },
      {
        type: 'p',
        text: 'this is the sweet spot for viral consumer-app ugc. here you lead with the pain they already recognize, twist the knife a little bit 🤏 on the annoying old habit, and introduce your product as the obvious new mechanism.',
      },
      {
        type: 'p',
        parts: [
          { text: 'cal ai', bold: true },
          {
            text: ' blew up with this, as you probably already realize (please go read about them if you haven\'t already). millions of people hated tracking calories because typing "150g grilled chicken breast" into myfitnesspal three times a day is just sad after a point. cal ai didn\'t waste 20 seconds explaining what "calorie deficit" is. their hook was just "stop logging food manually," followed by a 2-second clip of someone snapping a photo of their plate and getting the macros instantly. the show and tell worked crazy.',
          },
        ],
      },
      {
        type: 'image',
        src: `${IMG_BASE}/05-cal-ai-grid.jpg`,
        alt: 'Grid of viral Cal AI short-form UGC videos',
        caption: 'Cal AI blew up closing the gap',
      },
      {
        type: 'callout',
        label: 'ugc formats that work here:',
        text: '"pov: you\'re still doing x manually," old-way vs. new-way split screens, green-screen rants, "why is nobody talking about this" demos.',
      },
      {
        type: 'callout',
        label: 'the rule:',
        text: 'show the annoying workaround in seconds 0 to 3, flash the new way by second 5.',
      },

      { type: 'h2', text: '3. solution aware' },
      {
        type: 'subhead',
        text: "they know the category exists and they're window shopping or they use your competitor.",
      },
      {
        type: 'image',
        src: `${IMG_BASE}/06-distracted-boyfriend.jpg`,
        alt: 'Distracted boyfriend meme representing competitor switching',
      },
      {
        type: 'p',
        text: "if you're launching into a crowded space, most of your high-intent buyers live here. they know their problem, they know apps/products like yours exist, and they're probably already using your competitor.",
      },
      {
        type: 'p',
        text: "explaining the basic problem to these people is redundant. they're way past that.",
      },
      {
        type: 'p',
        text: 'here your usp has to carry the video. call out why the default option is annoying and show why yours is faster, sharper, or less painful to use.',
      },
      {
        type: 'p',
        text: 'think about all the "i tested 5 ai note-takers so you don\'t have to" reels, or creators running a 20-second split screen against the default everyone already uses (like showing why they dropped google for perplexity to get one cited answer instead of ten seo-bloated links). the viewer gets clarity in two seconds instead of digging through an app store page wondering if it beats what they already pay for.',
      },
      {
        type: 'callout',
        label: 'ugc formats that work here:',
        text: 'head-to-head comparisons, "why i switched from [competitor]," honest tier lists, side-by-side speed tests.',
      },
      {
        type: 'callout',
        label: 'the rule:',
        text: 'expect a lower view ceiling than stages 1 and 2, and a much higher install rate. these videos crush on organic search and paid ugc whitelisting.',
      },

      { type: 'h2', text: '4. product aware' },
      {
        type: 'subhead',
        text: "they already know you, they're on the fence, lurking like a stalker.",
      },
      {
        type: 'image',
        src: `${IMG_BASE}/07-jim-blinds.jpg`,
        alt: 'Jim peering through window blinds meme',
      },
      {
        type: 'p',
        text: 'these people saw your creator twice last week, tapped your profile, or maybe even downloaded the app and decided not to buy at the paywall.',
      },
      {
        type: 'p',
        text: "showing them another generic top-of-funnel hook is a sorry waste. they already know what you do. they're stalling on price, trust, or pure laziness.",
      },
      {
        type: 'callout',
        label: 'ugc formats that work here:',
        text: 'pinned videos on your brand page, "how i actually use this every day," comment-reply videos answering "is it free?" or "does it actually work for x?," and clean limited-time offer clips for urgency.',
      },
      {
        type: 'callout',
        label: 'the rule:',
        text: 'stop chasing viral views on stage 4. its entire job is closing profile stalkers and warm viewers who already saw your stage 1 or 2 videos twice.',
      },

      { type: 'h2', text: 'same solution, but 4 different first 3 seconds' },
      {
        type: 'image',
        src: `${IMG_BASE}/08-four-hooks-timeline.jpg`,
        alt: 'Branching timeline representing four distinct opening hooks',
      },
      {
        type: 'p',
        text: "say you're briefing creators for an ai voice-dictation app (👀) for laptops. you can work with four totally different opening lines:",
      },
      {
        type: 'p',
        text: '- problem unaware: "you spend 3 hours a day typing stuff you could\'ve said out loud in 20 minutes"',
      },
      {
        type: 'p',
        text: '- problem aware: "if your brain moves faster than your fingers, stop typing your slack replies manually"',
      },
      {
        type: 'p',
        text: '- solution aware: "apple dictation butchers half your sentences. watch what happens when i say the same thing here"',
      },
      {
        type: 'p',
        text: '- product aware: "for everyone asking if it works offline, we just dropped local mode + a 14-day free trial this week"',
      },
      {
        type: 'p',
        text: 'notice how the first hook would bore a warm profile visitor, and the fourth hook would die in 300-view jail on a cold feed.',
      },

      {
        type: 'h2',
        parts: [
          { text: 'where most ugc funnels ' },
          { text: 'actually', italic: true },
          { text: ' break' },
        ],
      },
      {
        type: 'p',
        text: 'getting the reel right is only half of it. you need to fix the pipeline for when someone gets curious and taps your profile or searches the app store.',
      },
      {
        type: 'p',
        parts: [
          { text: 'if a stage 2 reel pops off and sends 30,000 people to your page, your 3 pinned videos and bio look like a ' },
          { text: 'dead corporate brochure', italic: true },
          { text: ' instead of a solid stage 3 and 4 proof.' },
        ],
      },
      {
        type: 'p',
        parts: [
          { text: 'and this is ' },
          { text: 'exactly', italic: true },
          { text: ' how it looks like:' },
        ],
      },
      {
        type: 'image',
        src: `${IMG_BASE}/09-horse-drawing.jpg`,
        alt: 'Unfinished horse drawing meme showing a polished start and broken finish',
      },
      {
        type: 'p',
        text: 'or they search your app on the app store and immediately get slapped with a cold paywall that has zero connection to the pain from the reel they just watched.',
      },

      { type: 'h2', text: 'how to run this with creators?' },
      {
        type: 'p',
        parts: [
          { text: 'the best creators are the ones with real autonomy.', italic: true },
          { text: ' give them the map so they can think for themselves instead of reading scripts like robots.' },
        ],
      },
      {
        type: 'p',
        text: 'walk them through these 4 stages in plain english before their first batch of shoots until it clicks. make them ask questions and give product-oriented answers.',
      },
      {
        type: 'p',
        text: 'and never lock your creators into one stage forever. experiment across the stages.',
      },
      {
        type: 'p',
        text: 'if you only shoot stage 1, you collect meaningless views, zero revenue, and burn cash on milestone bonuses. if you only shoot stage 4, you rot in sub-1k view jail and blame the creator or the algo.',
      },
      {
        type: 'p',
        text: 'a sane starting split for weekly creator briefs:',
      },
      {
        type: 'ul',
        items: [
          [{ text: '70 to 80% stage 1 and 2 to pull in fresh cold viewers' }],
          [
            {
              text: '20 to 30% stage 3 and 4 for comparisons, comment replies, pinned profile conversion, and paid whitelisting',
            },
          ],
        ],
      },
      {
        type: 'p',
        text: 'so, next time a ugc batch flops, grill your strategist before you fire your growth intern or creator.',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'if you want the sequel on why all this reach still dies without the right product and paywall, read my piece on reach vs growth next: ',
          },
          {
            text: 'reach ≠ growth ↗',
            portfolioHash: 'blog/consumer-distribution-india',
          },
        ],
      },

    ],
  },
}
