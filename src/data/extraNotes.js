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
    dateShort: 'Dec 16, 2026',
    timestamp: 'Updated December 16, 2026',
    preview: 'theater, cinema, photography, classical vocals, tinkering, motorcycles, kebabs.',
    blocks: [
      { type: 'h2', text: 'cinema, theater & frames' },
      {
        type: 'ul',
        items: [
          [
            {
              text: 'spent 2016-2020 directing and editing short films, audio dramas, and stage plays (some screened across india, boston, new york, and sydney), which is where the obsession with pacing, framing, and acting comes from.',
            },
          ],
          [
            {
              text: "cinema: satyajit ray's charulata, wake up sid, masaan & spider-verse. sucker for quiet framing.",
            },
          ],
          [
            {
              text: 'photography: street, bird silhouettes & mountain frames on a nikon p510 and blackmagic on iphone 17 pro.',
            },
          ],
          [
            {
              text: 'f1 & nights: verstappen loyalist on sundays, occasional hindi/urdu/bengali shayari, and unreasonably competitive at trivia & board games.',
            },
          ],
        ],
      },
      { type: 'h2', text: 'music & tinkering' },
      {
        type: 'ul',
        items: [
          [
            {
              text: '12 years of hindustani classical vocal training, ex-president of raaga (du, 11 podiums), and a harmonica in the bag.',
            },
          ],
          [
            {
              text: 'ragas yaman & darbari sit right next to kolkata bangla rock (chandrabindoo, fossils) and delhi hip-hop (seedhe maut).',
            },
          ],
          [
            {
              text: 'no-code tinkering: wiring up local offline macos workflows (like whisper + minutes transcription pipelines) and small internal ai tools when off-the-shelf apps feel bloated.',
            },
          ],
        ],
      },
      { type: 'h2', text: 'roads & food' },
      {
        type: 'ul',
        items: [
          [
            {
              text: 'motorcycling: started on a scooty pep+ in 2013, moved up to a dominar 400 & rented enfields, and did 400+ km in winter cold to kanatal. plotting the first bike.',
            },
          ],
          [
            {
              text: 'bengaluru walks: 5k-10k daily steps around hsr, kudlu gate & koramangala, usually ending with specialty coffee at got tea.',
            },
          ],
          [
            {
              text: 'food: two years in lucknow ruined me for average kebabs forever (tunday kababi in aminabad is the only valid baseline). i run on specialty coffee. strictly anti-lauki, anti-bhindi, anti-baingan.',
            },
          ],
        ],
      },
    ],
  },
}
