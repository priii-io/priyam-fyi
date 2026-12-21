export const EXTRA_NOTES = {
  'on-rotation': {
    id: 'on-rotation',
    folderId: 'off-the-clock',
    emoji: '🎧',
    title: 'on rotation',
    dateShort: 'Dec 14, 2026',
    timestamp: 'Updated December 14, 2026',
    preview: '7 tracks on repeat + two spotify playlists.',
    blocks: [
      {
        type: 'p',
        text: 'tracks i keep coming back to.',
      },
      { type: 'h2', text: 'tracks' },
      {
        type: 'ul',
        items: [
          [
            { text: 'amar bhindeshi tara', href: 'https://www.youtube.com/watch?v=RH1mj0DsH4I' },
            { text: ' - chandrabindoo' },
          ],
          [
            { text: 'pyaari amaanat', href: 'https://www.youtube.com/watch?v=pn7-ZM81hQM' },
            { text: ' - arpit bala' },
          ],
          [
            { text: 'tere naina', href: 'https://www.youtube.com/watch?v=GYgnPrmbxH4' },
            { text: ' - shankar mahadevan & shreya ghoshal' },
          ],
          [
            { text: 'the few things', href: 'https://www.youtube.com/watch?v=Zt5FDgIIAs8' },
            { text: ' - jp saxe & charlotte lawrence' },
          ],
          [
            { text: 'like that', href: 'https://www.youtube.com/watch?v=t-AArZG4TrM' },
            { text: ' - jp saxe' },
          ],
          [
            { text: 'hasnuhana', href: 'https://www.youtube.com/watch?v=h1PMLoiiliA' },
            { text: ' - fossils' },
          ],
          [
            { text: 'one more light', href: 'https://www.youtube.com/watch?v=8hP6WROycAU' },
            { text: ' - linkin park' },
          ],
        ],
      },
      { type: 'h2', text: 'spotify playlists' },
      {
        type: 'ul',
        items: [
          [{ text: 'feels ↗', spotifyPlaylistId: '0wu8pPCudvtNa2QDGATPJi' }],
          [{ text: 'calm. ↗', spotifyPlaylistId: '5TiTr6eOwIEhb6Maq95SJ5' }],
        ],
      },
    ],
  },

  'side-quests': {
    id: 'side-quests',
    folderId: 'off-the-clock',
    emoji: '📷',
    title: 'side quests',
    dateShort: 'Dec 21, 2026',
    timestamp: 'Updated December 21, 2026',
    preview: 'the stuff that keeps me sane outside growth charts and creator spreadsheets.',
    blocks: [
      {
        type: 'p',
        muted: true,
        text: 'the stuff that keeps me sane outside growth charts and creator spreadsheets.',
      },
      { type: 'h2', text: 'cinema, theater & frames' },
      {
        type: 'p',
        text: "most of how i think about hooks, pacing, and visual storytelling didn't come from marketing blogs. it came from spending 2016 to 2020 directing, editing, and putting together short films, audio dramas, and stage plays from scratch. a few of those pieces ended up screening across india and at events in boston, new york, and sydney. once you spend years obsessing over why a scene drags by two seconds or why an actor's pause lands, you never really turn that brain off.",
      },
      {
        type: 'p',
        parts: [
          { text: "as a viewer, i'm a sucker for quiet framing and films that don't rush you. satyajit ray's " },
          { text: 'charulata', italic: true },
          { text: ' is still the gold standard for me, right alongside ' },
          { text: 'wake up sid', italic: true },
          { text: ', ' },
          { text: 'masaan', italic: true },
          { text: ', and ' },
          { text: 'spider-verse', italic: true },
          { text: ' for completely different reasons.' },
        ],
      },
      {
        type: 'p',
        text: "that same habit spills into photography. i don't carry a heavy kit around, mostly just a nikon p510 or the blackmagic camera app on my iphone 17 pro, chasing street moments, bird silhouettes, and mountain frames whenever the light does something interesting.",
      },
      { type: 'h2', text: 'music' },
      {
        type: 'p',
        text: 'i spent 12 years training in hindustani classical vocals, and in college at du i ended up running raaga as president (picking up 11 podium finishes along the way). i still keep a harmonica in my bag for the days i want to mess around without pulling out a screen.',
      },
      {
        type: 'p',
        parts: [
          {
            text: 'because of that, my listening habits have zero genre loyalty. ragas yaman and darbari sit comfortably next to kolkata bangla rock (chandrabindoo and fossils are permanent fixtures) and delhi hip-hop (seedhe maut). if you want the actual tracks i keep coming back to, they live in ',
          },
          { text: 'on rotation', noteId: 'on-rotation' },
          { text: '.' },
        ],
      },
      { type: 'h2', text: 'motorcycles & bengaluru walks' },
      {
        type: 'p',
        text: 'my two-wheeler arc started back in 2013 on a scooty pep+, eventually moved up to a dominar 400 and rented enfields, and peaked (so far) with a 400+ km ride through winter cold up to kanatal. there is nothing quite like freezing your fingers off on mountain hairpins to clear your head. still plotting my first proper bike in bengaluru.',
      },
      {
        type: 'p',
        text: "on regular weekdays when i'm not on a bike, i'm usually walking. 5k to 10k steps around hsr, kudlu gate, and koramangala is how i think through messy problems, and most of those loops mysteriously end with specialty coffee at got tea.",
      },
      { type: 'h2', text: 'tinkering & sundays' },
      {
        type: 'p',
        text: "i don't have a coding background, which somehow makes building small no-code tools even more fun. whenever an off-the-shelf app feels bloated or overpriced, i end up wiring together local offline macos workflows (like whisper + minutes transcription pipelines) or small internal ai bots just to scratch my own itch.",
      },
      {
        type: 'p',
        text: 'sundays are usually reserved for f1 (verstappen loyalist, no apologies), getting unreasonably competitive over trivia and board games, and the occasional late-night hindi, urdu, or bengali shayari rabbit hole.',
      },
      { type: 'h2', text: 'food & hard rules' },
      {
        type: 'p',
        text: 'two years in lucknow permanently ruined average kebabs for me. tunday kababi in aminabad is the only valid baseline, and everything else gets judged unfairly against it. day to day, i basically run on specialty coffee.',
      },
      {
        type: 'p',
        text: 'non-negotiable hard rules: strictly anti-lauki, anti-bhindi, and anti-baingan. no exceptions.',
      },
    ],
  },
}
