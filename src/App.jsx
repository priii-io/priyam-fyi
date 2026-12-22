import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ALL_NOTE_IDS, FOLDERS, NOTES, noteMatchesQuery } from './data/notesData'

const DEFAULT_NOTE_ID = 'start-here'
const SPOTIFY_PLAYLIST_BASE = 'https://open.spotify.com/playlist'

function parseHashState() {
  if (typeof window === 'undefined') {
    return { noteId: DEFAULT_NOTE_ID, mobileView: 'home' }
  }
  const hash = window.location.hash.replace(/^#/, '').trim()
  if (!hash || hash === 'notes' || hash === DEFAULT_NOTE_ID) {
    return { noteId: DEFAULT_NOTE_ID, mobileView: 'home' }
  }
  if (NOTES[hash]) {
    return { noteId: hash, mobileView: 'note' }
  }
  return { noteId: DEFAULT_NOTE_ID, mobileView: 'home' }
}

function handleGlassPointerMove(event) {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }
  const rect = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  event.currentTarget.style.setProperty('--lg-x', `${x.toFixed(1)}%`)
  event.currentTarget.style.setProperty('--lg-y', `${y.toFixed(1)}%`)
}

function FolderIcon({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="w-[15px] h-[15px] shrink-0 text-[#EAB308]"
      aria-hidden="true"
    >
      {open ? (
        <path
          d="M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.58c.46 0 .9.18 1.23.51l.93.94h5.76A1.75 1.75 0 0 1 17.5 6.95v7.3A1.75 1.75 0 0 1 15.75 16H4.25A1.75 1.75 0 0 1 2.5 14.25v-8.75Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M2.5 5.5A1.75 1.75 0 0 1 4.25 3.75h3.58c.46 0 .9.18 1.23.51l.93.94h5.76A1.75 1.75 0 0 1 17.5 6.95v7.3A1.75 1.75 0 0 1 15.75 16H4.25A1.75 1.75 0 0 1 2.5 14.25v-8.75Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`w-3 h-3 text-[#7D7D82] transition-transform duration-150 ${
        open ? 'rotate-90' : ''
      }`}
      aria-hidden="true"
    >
      <path
        d="M6 3.5L10.5 8L6 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SearchIcon({ className = 'w-3.5 h-3.5 text-[#8E8E93] shrink-0' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10.75 10.75L13.75 13.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BackChevron() {
  return (
    <svg
      viewBox="0 0 12 20"
      fill="none"
      className="w-[10px] h-[17px] shrink-0 -ml-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]"
      aria-hidden="true"
    >
      <path
        d="M10 2L2 10L10 18"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="w-[17px] h-[17px] shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]"
      aria-hidden="true"
    >
      <path
        d="M10 3v9.5M6.75 6.25L10 3l3.25 3.25M4.5 9.75v5.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-3.5 h-3.5 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M6.5 9.5L9.5 6.5M7.2 4.3L8.4 3.1a2.7 2.7 0 0 1 3.82 3.82L11 8.1M8.8 11.7l-1.2 1.2a2.7 2.7 0 0 1-3.82-3.82L5 7.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckIcon({ className = 'w-3.5 h-3.5 shrink-0 text-[#EAB308]' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SidebarIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-3.5 h-3.5 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2.5"
        width="12"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M6 2.5v11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function InlineParts({ parts, onSelectNote }) {
  return parts.map((part, idx) => {
    const emphasisClass = [
      part.bold ? 'font-semibold text-[#F5F5F7]' : '',
      part.italic ? 'italic' : '',
    ]
      .filter(Boolean)
      .join(' ')

    const resolvedHref = part.spotifyPlaylistId
      ? `${SPOTIFY_PLAYLIST_BASE}/${part.spotifyPlaylistId}`
      : part.href
    if (resolvedHref) {
      const isExternal = resolvedHref.startsWith('http')
      return (
        <a
          key={idx}
          href={resolvedHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noreferrer' : undefined}
          className={`inline text-left text-[#EAB308] hover:text-[#FACC15] hover:underline underline-offset-4 decoration-[#EAB308]/50 transition-colors ${emphasisClass}`}
        >
          {part.text}
        </a>
      )
    }
    if (part.noteId) {
      const internalHref =
        part.noteId === DEFAULT_NOTE_ID ? '/' : `#${part.noteId}`
      return (
        <a
          key={idx}
          href={internalHref}
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault()
              onSelectNote(part.noteId)
            }
          }}
          className={`inline text-left text-[#EAB308] hover:text-[#FACC15] hover:underline underline-offset-4 decoration-[#EAB308]/50 cursor-pointer transition-colors ${emphasisClass}`}
        >
          {part.text}
        </a>
      )
    }
    return (
      <span key={idx} className={emphasisClass || undefined}>
        {part.text}
      </span>
    )
  })
}

function NoteContent({ note, onSelectNote, desktop = false }) {
  return (
    <div className={desktop ? 'w-full' : ''}>
      <div
        className={
          desktop
            ? 'w-full text-center text-[12px] text-[#7D7D82] pt-[62px] pb-5 select-none'
            : 'text-center text-[12px] text-[#7D7D82] pt-[calc(env(safe-area-inset-top)+4.5rem)] mb-5 select-none'
        }
      >
        {note.timestamp}
      </div>

      <article
        className={
          desktop
            ? 'w-full max-w-[720px] mx-auto px-10 lg:px-12 pb-24'
            : 'w-full max-w-[660px] mx-auto px-5 sm:px-9 pb-[max(7.25rem,calc(env(safe-area-inset-bottom)+5.5rem))]'
        }
      >
        <h1 className="flex items-start gap-2.5 text-[28px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.18] text-[#F5F5F7] mb-5">
          <span
            aria-hidden="true"
            className="text-[26px] sm:text-[30px] leading-none mt-[2px] shrink-0"
          >
            {note.emoji}
          </span>
          <span>{note.title}</span>
        </h1>

        {note.blocks[0]?.type === 'meta' && (
          <p className="text-[13.5px] text-[#98989D] -mt-2 mb-5">
            <InlineParts parts={note.blocks[0].parts} onSelectNote={onSelectNote} />
          </p>
        )}

        {note.coverImage && (
          <figure className="mb-6">
            <img
              src={note.coverImage}
              alt={note.coverAlt || note.title}
              className="w-full rounded-[16px] border border-white/[0.08] object-cover shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
            />
          </figure>
        )}

        <div className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.62] text-[#E5E5EA]">
          {note.blocks.map((block, idx) => {
            if (idx === 0 && block.type === 'meta') {
              return null
            }

            if (block.type === 'meta') {
              return (
                <p key={idx} className="text-[13.5px] text-[#98989D] -mt-2 mb-5">
                  <InlineParts parts={block.parts} onSelectNote={onSelectNote} />
                </p>
              )
            }

            if (block.type === 'h2') {
              return (
                <h2
                  key={idx}
                  className="text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#F5F5F7] pt-5 pb-0.5"
                >
                  {block.parts ? (
                    <InlineParts parts={block.parts} onSelectNote={onSelectNote} />
                  ) : (
                    block.text
                  )}
                </h2>
              )
            }

            if (block.type === 'subhead') {
              return (
                <p
                  key={idx}
                  className="italic text-[15.5px] sm:text-[16px] text-[#D1D1D6] -mt-2.5"
                >
                  {block.parts ? (
                    <InlineParts parts={block.parts} onSelectNote={onSelectNote} />
                  ) : (
                    block.text
                  )}
                </p>
              )
            }

            if (block.type === 'callout') {
              return (
                <div key={idx} className="space-y-1 pt-1">
                  {block.label && (
                    <p className="italic text-[14.5px] sm:text-[15px] text-[#AEAEB2]">
                      {block.label}
                    </p>
                  )}
                  <p>
                    {block.parts ? (
                      <InlineParts parts={block.parts} onSelectNote={onSelectNote} />
                    ) : (
                      block.text
                    )}
                  </p>
                </div>
              )
            }

            if (block.type === 'image') {
              return (
                <figure key={idx} className="py-2">
                  <img
                    src={block.src}
                    alt={block.alt || ''}
                    loading="lazy"
                    className="w-full rounded-[16px] border border-white/[0.08] bg-[#1C1C1E]"
                  />
                  {block.caption && (
                    <figcaption className="mt-2 text-center text-[12.5px] text-[#8E8E93]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              )
            }

            if (block.type === 'divider') {
              return (
                <div
                  key={idx}
                  aria-hidden="true"
                  className="py-5 text-center text-[15px] tracking-[0.45em] text-[#8E8E93] select-none"
                >
                  ···
                </div>
              )
            }

            if (block.type === 'ul') {
              return (
                <ul key={idx} className="space-y-2.5 pl-5 list-disc marker:text-[#F5F5F7]">
                  {block.items.map((itemParts, iIdx) => (
                    <li key={iIdx} className="pl-0.5">
                      <InlineParts parts={itemParts} onSelectNote={onSelectNote} />
                    </li>
                  ))}
                </ul>
              )
            }

            return (
              <p
                key={idx}
                className={[
                  block.muted ? 'text-[14px] text-[#98989D] pt-2' : '',
                  block.italic ? 'italic text-[#D1D1D6]' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {block.parts ? (
                  <InlineParts parts={block.parts} onSelectNote={onSelectNote} />
                ) : (
                  block.text
                )}
              </p>
            )
          })}
        </div>
      </article>
    </div>
  )
}

const SIDEBAR_DEFAULT_WIDTH = 296
const SIDEBAR_MIN_WIDTH = 220
const SIDEBAR_MAX_WIDTH = 420
const SIDEBAR_STORAGE_KEY = 'priyam_fyi_sidebar_width'

export default function App() {
  const initialState = useMemo(() => parseHashState(), [])
  const [activeNoteId, setActiveNoteId] = useState(initialState.noteId)
  const [mobileOverlayNoteId, setMobileOverlayNoteId] = useState(initialState.noteId)
  const [mobileView, setMobileView] = useState(initialState.mobileView)
  const [mobileTransition, setMobileTransition] = useState(null)
  const [mobilePushFromHome, setMobilePushFromHome] = useState(true)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [mobileSearchAnim, setMobileSearchAnim] = useState(null)
  const [suppressSearchSpring, setSuppressSearchSpring] = useState(false)
  const [shareMorphAnim, setShareMorphAnim] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedNoteId, setCopiedNoteId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isResizing, setIsResizing] = useState(false)
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    if (typeof window === 'undefined') return SIDEBAR_DEFAULT_WIDTH
    const saved = Number(window.localStorage.getItem(SIDEBAR_STORAGE_KEY))
    if (Number.isFinite(saved) && saved >= SIDEBAR_MIN_WIDTH && saved <= SIDEBAR_MAX_WIDTH) {
      return saved
    }
    return SIDEBAR_DEFAULT_WIDTH
  })
  const sidebarWidthRef = useRef(sidebarWidth)
  const [openFolders, setOpenFolders] = useState(() =>
    Object.fromEntries(FOLDERS.map((f) => [f.id, f.defaultOpen])),
  )

  const startSidebarResize = useCallback((event) => {
    event.preventDefault()
    setIsResizing(true)
  }, [])

  useEffect(() => {
    if (!isResizing) return
    const onMouseMove = (event) => {
      const clamped = Math.min(
        SIDEBAR_MAX_WIDTH,
        Math.max(SIDEBAR_MIN_WIDTH, event.clientX),
      )
      sidebarWidthRef.current = clamped
      setSidebarWidth(clamped)
    }
    const onMouseUp = () => {
      setIsResizing(false)
      try {
        window.localStorage.setItem(
          SIDEBAR_STORAGE_KEY,
          String(sidebarWidthRef.current),
        )
      } catch {
        // Ignore storage write errors
      }
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [isResizing])

  const desktopReaderRef = useRef(null)
  const mobileReaderRef = useRef(null)
  const mobileHomeRef = useRef(null)
  const homeScrollTopRef = useRef(0)
  const desktopSearchRef = useRef(null)
  const mobileSearchRef = useRef(null)
  const copyTimerRef = useRef(null)
  const pendingNavRafRef = useRef(null)
  const navTransitionTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (pendingNavRafRef.current) cancelAnimationFrame(pendingNavRafRef.current)
      if (navTransitionTimerRef.current) clearTimeout(navTransitionTimerRef.current)
    }
  }, [])

  const activeNote = NOTES[activeNoteId] || NOTES[DEFAULT_NOTE_ID]
  const homeNote = NOTES[DEFAULT_NOTE_ID]

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.title =
      activeNote.id === DEFAULT_NOTE_ID
        ? 'priyam.fyi'
        : `${activeNote.title} · priyam.fyi`
  }, [activeNote.id, activeNote.title])

  // Restore exact Home scroll position whenever returning to mobile home (button or Safari swipe-back)
  useLayoutEffect(() => {
    if (mobileView === 'home' && mobileHomeRef.current) {
      mobileHomeRef.current.scrollTop = homeScrollTopRef.current
    }
  }, [mobileView])

  const resetReaderScrollTop = useCallback(() => {
    if (desktopReaderRef.current) desktopReaderRef.current.scrollTop = 0
    if (mobileReaderRef.current) mobileReaderRef.current.scrollTop = 0
  }, [])

  const handleMobileHomeScroll = useCallback(
    (event) => {
      const el = event.currentTarget
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight)
      homeScrollTopRef.current = Math.min(maxScroll, Math.max(0, el.scrollTop))
      if (mobileSearchOpen && !searchQuery.trim()) {
        setMobileSearchAnim('close')
        setMobileSearchOpen(false)
        mobileSearchRef.current?.blur()
      }
    },
    [mobileSearchOpen, searchQuery],
  )

  const scheduleTransitionClear = useCallback(() => {
    if (navTransitionTimerRef.current) clearTimeout(navTransitionTimerRef.current)
    navTransitionTimerRef.current = setTimeout(() => {
      navTransitionTimerRef.current = null
      setMobileTransition(null)
    }, 410)
  }, [])

  const commitNoteNavigation = useCallback(
    (noteId, { pushHistory = true, animateMobile = true, fromHome = true } = {}) => {
      const isHome = noteId === DEFAULT_NOTE_ID
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const shouldAnimate = animateMobile && !prefersReducedMotion
      if (!isHome) {
        setMobileOverlayNoteId(noteId)
        setMobilePushFromHome(fromHome)
      }
      if (shouldAnimate) {
        setMobileTransition(isHome ? 'pop' : 'push')
        scheduleTransitionClear()
      } else {
        if (navTransitionTimerRef.current) clearTimeout(navTransitionTimerRef.current)
        setMobileTransition(null)
      }
      setActiveNoteId(noteId)
      setMobileView(isHome ? 'home' : 'note')
      setMobileSearchOpen(false)
      setMobileSearchAnim(null)
      setSuppressSearchSpring(false)
      setShareMorphAnim(null)
      if (typeof window !== 'undefined') {
        const nextUrl = isHome ? window.location.pathname : `#${noteId}`
        const currentUrl =
          window.location.hash || window.location.pathname
        if (pushHistory && currentUrl !== nextUrl) {
          window.history.pushState(
            { noteId, mobileView: isHome ? 'home' : 'note' },
            '',
            nextUrl,
          )
        } else {
          window.history.replaceState(
            { noteId, mobileView: isHome ? 'home' : 'note' },
            '',
            nextUrl,
          )
        }
      }
      if (!isHome) {
        resetReaderScrollTop()
      } else if (desktopReaderRef.current) {
        desktopReaderRef.current.scrollTop = 0
      }
    },
    [resetReaderScrollTop, scheduleTransitionClear],
  )

  const selectNote = useCallback(
    (noteId, { pushHistory = true, animateMobile = true } = {}) => {
      if (!NOTES[noteId]) return
      const isHome = noteId === DEFAULT_NOTE_ID
      const fromHome = mobileView === 'home'
      if (!isHome && mobileHomeRef.current) {
        homeScrollTopRef.current = mobileHomeRef.current.scrollTop
      }
      if (pendingNavRafRef.current) {
        cancelAnimationFrame(pendingNavRafRef.current)
        pendingNavRafRef.current = null
      }
      // If the mobile search pill is open, clear query and paint the collapsed 48px circle
      // BEFORE pushState so Safari's swipe-back snapshot never caches an open or filtered bar.
      if (!isHome && mobileSearchOpen && typeof window !== 'undefined') {
        mobileSearchRef.current?.blur()
        setSuppressSearchSpring(true)
        setMobileSearchAnim(null)
        setMobileSearchOpen(false)
        setSearchQuery('')
        pendingNavRafRef.current = window.requestAnimationFrame(() => {
          pendingNavRafRef.current = window.requestAnimationFrame(() => {
            pendingNavRafRef.current = null
            commitNoteNavigation(noteId, { pushHistory, animateMobile, fromHome })
          })
        })
        return
      }
      commitNoteNavigation(noteId, { pushHistory, animateMobile, fromHome })
    },
    [commitNoteNavigation, mobileSearchOpen, mobileView],
  )

  const openMobileHome = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion) {
      setMobileTransition('pop')
      scheduleTransitionClear()
    } else {
      if (navTransitionTimerRef.current) clearTimeout(navTransitionTimerRef.current)
      setMobileTransition(null)
    }
    setMobileView('home')
    setActiveNoteId(DEFAULT_NOTE_ID)
    setMobileSearchAnim(null)
    setSuppressSearchSpring(false)
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.pushState(
        { noteId: DEFAULT_NOTE_ID, mobileView: 'home' },
        '',
        window.location.pathname,
      )
    }
  }, [scheduleTransitionClear])

  const openMobileSearch = useCallback(() => {
    setSuppressSearchSpring(false)
    setMobileSearchAnim('open')
    setMobileSearchOpen(true)
    setTimeout(() => mobileSearchRef.current?.focus(), 70)
  }, [])

  const closeOrClearMobileSearch = useCallback(() => {
    if (searchQuery) {
      setSearchQuery('')
      mobileSearchRef.current?.focus()
      return
    }
    setMobileSearchAnim('close')
    setMobileSearchOpen(false)
    mobileSearchRef.current?.blur()
  }, [searchQuery])

  useEffect(() => {
    const syncFromHistory = (event) => {
      if (navTransitionTimerRef.current) {
        clearTimeout(navTransitionTimerRef.current)
        navTransitionTimerRef.current = null
      }
      // Skip our CSS slide when navigating via Safari's native edge-swipe gesture
      setMobileTransition(null)
      if (event?.state?.mobileView) {
        const nextView =
          event.state.mobileView === 'list' ? 'home' : event.state.mobileView
        setMobileView(nextView)
        if (event.state.noteId && NOTES[event.state.noteId]) {
          setActiveNoteId(event.state.noteId)
          if (nextView === 'note') setMobileOverlayNoteId(event.state.noteId)
        }
        if (nextView === 'note') {
          resetReaderScrollTop()
        }
      } else {
        const parsed = parseHashState()
        setMobileView(parsed.mobileView)
        setActiveNoteId(parsed.noteId)
        if (parsed.mobileView === 'note') {
          setMobileOverlayNoteId(parsed.noteId)
          resetReaderScrollTop()
        }
      }
    }

    window.addEventListener('popstate', syncFromHistory)
    window.addEventListener('hashchange', syncFromHistory)
    return () => {
      window.removeEventListener('popstate', syncFromHistory)
      window.removeEventListener('hashchange', syncFromHistory)
    }
  }, [resetReaderScrollTop])

  const filteredFolders = useMemo(() => {
    return FOLDERS.map((folder) => ({
      ...folder,
      notes: folder.noteIds
        .map((id) => NOTES[id])
        .filter((note) => noteMatchesQuery(note, searchQuery)),
    })).filter((folder) => folder.notes.length > 0)
  }, [searchQuery])

  const mobileHomeFolders = useMemo(
    () => filteredFolders.filter((folder) => folder.id !== 'pinned'),
    [filteredFolders],
  )

  const visibleNoteIds = useMemo(() => {
    return filteredFolders.flatMap((folder) => {
      const isOpen = searchQuery.trim() ? true : openFolders[folder.id]
      return isOpen ? folder.notes.map((n) => n.id) : []
    })
  }, [filteredFolders, openFolders, searchQuery])

  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)

      if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
        e.preventDefault()
        setSidebarOpen((prev) => !prev)
        return
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSidebarOpen(true)
        setTimeout(() => desktopSearchRef.current?.focus(), 0)
        return
      }

      if (e.key === '/' && !isTyping) {
        e.preventDefault()
        setSidebarOpen(true)
        setTimeout(() => desktopSearchRef.current?.focus(), 0)
        return
      }

      if (e.key === 'Escape' && isTyping) {
        setSearchQuery('')
        setMobileSearchOpen(false)
        target.blur()
        return
      }

      if (isTyping || visibleNoteIds.length === 0) return

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (window.innerWidth < 768) return
        e.preventDefault()
        const currentIndex = visibleNoteIds.indexOf(activeNoteId)
        const delta = e.key === 'ArrowDown' ? 1 : -1
        const nextIndex =
          currentIndex === -1
            ? 0
            : (currentIndex + delta + visibleNoteIds.length) %
              visibleNoteIds.length
        selectNote(visibleNoteIds[nextIndex], { pushHistory: false, animateMobile: false })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeNoteId, selectNote, visibleNoteIds])

  const toggleFolder = (folderId) => {
    setOpenFolders((prev) => ({ ...prev, [folderId]: !prev[folderId] }))
  }

  const activeFolder = FOLDERS.find((f) => f.id === activeNote.folderId)
  const totalNotesCount = ALL_NOTE_IDS.length
  const isCopied = copiedNoteId === activeNote.id
  const isMobileFiltering = Boolean(searchQuery.trim())

  const copyActiveNoteLink = useCallback(async () => {
    if (typeof window === 'undefined') return
    const origin = window.location.origin
    const url =
      activeNote.id === DEFAULT_NOTE_ID
        ? `${origin}/`
        : `${origin}/#${activeNote.id}`
    let copied = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        copied = true
      }
    } catch {
      copied = false
    }
    if (!copied && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = url
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        textarea.style.pointerEvents = 'none'
        document.body.appendChild(textarea)
        textarea.select()
        textarea.setSelectionRange(0, url.length)
        copied = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        copied = false
      }
    }
    if (copied) {
      setShareMorphAnim('open')
      setCopiedNoteId(activeNote.id)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => {
        setShareMorphAnim('close')
        setCopiedNoteId(null)
      }, 1800)
    }
  }, [activeNote.id])

  const renderDesktopSearchInput = (inputRef = null, showShortcut = false) => (
    <div className="relative flex items-center gap-2 px-2.5 py-1.5 rounded-[9px] bg-[#2C2C2E] border border-white/[0.06] focus-within:border-[#EAB308]/50 transition-colors">
      <SearchIcon />
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search"
        aria-label="Search notes"
        className="w-full bg-transparent text-[16px] md:text-[14px] text-[#F5F5F7] placeholder-[#8E8E93] focus:outline-none"
      />
      {searchQuery ? (
        <button
          type="button"
          onClick={() => setSearchQuery('')}
          className="text-[12px] text-[#8E8E93] hover:text-[#F5F5F7] px-1 cursor-pointer"
          aria-label="Clear search"
        >
          ✕
        </button>
      ) : (
        showShortcut && (
          <kbd className="hidden lg:inline-block text-[11px] text-[#6E6E73] px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.06] font-sans select-none">
            /
          </kbd>
        )
      )}
    </div>
  )

  return (
    <div className="h-[100dvh] w-full bg-black md:bg-[#1C1C1E] text-[#F5F5F7] flex flex-col md:flex-row overflow-hidden">
      {/* DESKTOP & TABLET SIDEBAR (macOS Apple Notes 2-pane layout) */}
      {sidebarOpen && (
        <>
          <aside
            style={{ width: `${sidebarWidth}px` }}
            className="hidden md:flex shrink-0 flex-col bg-[#202022] border-r border-white/[0.08] h-full"
          >
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06] space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[19px] font-bold tracking-[-0.02em] text-[#F5F5F7]">
                  Notes
                </span>
                <span className="text-[12px] text-[#8E8E93]">
                  {totalNotesCount} Notes
                </span>
              </div>
              {renderDesktopSearchInput(desktopSearchRef, true)}
            </div>

            <nav
              aria-label="Notes folders"
              className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4"
            >
              {filteredFolders.length === 0 ? (
                <div className="px-2 py-5 text-center">
                  <p className="text-[13px] text-[#8E8E93]">No matching notes.</p>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-2 text-[12.5px] text-[#EAB308] hover:text-[#FACC15] cursor-pointer"
                    >
                      Clear search
                    </button>
                  )}
                </div>
              ) : (
                filteredFolders.map((folder) => {
                  const isOpen = searchQuery.trim() ? true : openFolders[folder.id]
                  return (
                    <div key={folder.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => toggleFolder(folder.id)}
                        className="w-full flex items-center gap-1.5 px-2 py-1 text-left rounded-md hover:bg-white/[0.04] transition-colors cursor-pointer"
                      >
                        <ChevronIcon open={isOpen} />
                        <FolderIcon open={isOpen} />
                        <span className="text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#98989D] flex-1">
                          {folder.label}
                        </span>
                        <span className="text-[11px] text-[#6E6E73]">
                          {folder.notes.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pl-1.5">
                          {folder.notes.map((note, idx) => {
                            const isSelected = note.id === activeNote.id
                            const nextNote = folder.notes[idx + 1]
                            const showDivider =
                              nextNote && !isSelected && nextNote.id !== activeNote.id
                            return (
                              <div key={note.id}>
                                <button
                                  type="button"
                                  onClick={() => selectNote(note.id)}
                                  className={`w-full text-left px-3 py-2 rounded-[9px] transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#A67F26]'
                                      : 'hover:bg-white/[0.05]'
                                  }`}
                                >
                                  <div
                                    className={`flex items-center gap-1.5 text-[13.5px] font-semibold truncate ${
                                      isSelected ? 'text-white' : 'text-[#F5F5F7]'
                                    }`}
                                  >
                                    <span aria-hidden="true" className="text-[13px]">
                                      {note.emoji}
                                    </span>
                                    <span className="truncate">{note.title}</span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-0.5 text-[12px] truncate">
                                    <span
                                      className={`shrink-0 ${
                                        isSelected
                                          ? 'text-[#FFF6DF]/90'
                                          : 'text-[#98989D]'
                                      }`}
                                    >
                                      {note.dateShort}
                                    </span>
                                    <span
                                      className={`truncate ${
                                        isSelected
                                          ? 'text-[#FFF6DF]/75'
                                          : 'text-[#7D7D82]'
                                      }`}
                                    >
                                      {note.preview}
                                    </span>
                                  </div>
                                </button>
                                {showDivider && (
                                  <div
                                    aria-hidden="true"
                                    className="mx-3 h-px bg-white/[0.07]"
                                  />
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </nav>

            <div className="px-4 py-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11.5px] text-[#7D7D82] select-none">
              <span>priyam.fyi</span>
              <span className="text-[#6E6E73]">↑↓ navigate</span>
            </div>
          </aside>
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            title="Drag to resize (double-click to reset)"
            onMouseDown={startSidebarResize}
            onDoubleClick={() => {
              sidebarWidthRef.current = SIDEBAR_DEFAULT_WIDTH
              setSidebarWidth(SIDEBAR_DEFAULT_WIDTH)
              try {
                window.localStorage.setItem(
                  SIDEBAR_STORAGE_KEY,
                  String(SIDEBAR_DEFAULT_WIDTH),
                )
              } catch {
                // Ignore storage write errors
              }
            }}
            className={`hidden md:block w-[5px] -ml-[3px] z-10 shrink-0 cursor-col-resize transition-colors ${
              isResizing
                ? 'bg-[#EAB308]/50'
                : 'bg-transparent hover:bg-[#EAB308]/35'
            }`}
          />
        </>
      )}

      {/* DESKTOP & TABLET READING PANE (Floating Liquid Glass top chrome) */}
      <div className="hidden md:flex relative flex-1 flex-col h-full bg-[#1C1C1E] min-w-0">
        <header className="pointer-events-none absolute top-0 inset-x-0 z-20 edge-fade-top-desktop px-4 pt-3 pb-5 flex items-center justify-between gap-3 select-none">
          <div
            onPointerMove={handleGlassPointerMove}
            className="pointer-events-auto liquid-glass rounded-full px-2 py-1 flex items-center gap-1.5 text-[12.5px] text-[#AEAEB2] max-w-[68%]"
          >
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="inline-flex items-center justify-center p-1.5 rounded-full text-[#AEAEB2] hover:text-[#F5F5F7] hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]/70 focus-visible:ring-inset transition-colors cursor-pointer"
              aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
              title={sidebarOpen ? 'Hide sidebar (Cmd+\\)' : 'Show sidebar (Cmd+\\)'}
            >
              <SidebarIcon />
            </button>
            <div className="flex items-center gap-1.5 pr-2.5 truncate">
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen(true)
                  if (activeFolder?.id) {
                    setOpenFolders((prev) => ({ ...prev, [activeFolder.id]: true }))
                  }
                }}
                className="text-[#98989D] hover:text-[#F5F5F7] transition-colors shrink-0 cursor-pointer"
              >
                {activeFolder?.label ?? 'Notes'}
              </button>
              <span className="text-[#636366] shrink-0">/</span>
              <span className="text-[#F5F5F7] truncate">{activeNote.title}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={copyActiveNoteLink}
            onPointerMove={handleGlassPointerMove}
            className="pointer-events-auto liquid-glass liquid-glass-interactive rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 text-[12px] text-[#E5E5EA] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]/70 focus-visible:ring-inset cursor-pointer shrink-0"
            aria-label="Copy link to this note"
          >
            {isCopied ? <CheckIcon /> : <LinkIcon />}
            <span>{isCopied ? 'Copied' : 'Copy link'}</span>
          </button>
        </header>

        <main
          ref={desktopReaderRef}
          className="flex-1 overflow-y-auto bg-[#1C1C1E]"
        >
          <NoteContent note={activeNote} onSelectNote={selectNote} desktop />
        </main>
      </div>

      {/* MOBILE VIEW (Keep Home mounted behind Note overlay to preserve exact Safari scroll position) */}
      <div className="flex md:hidden relative flex-col h-full w-full bg-black overflow-hidden">
        {/* MOBILE HOME LAYER (always mounted so scrollTop survives Safari swipe-back) */}
        <div
          aria-hidden={mobileView === 'note'}
          className={`absolute inset-0 flex flex-col h-full w-full bg-black ${
            mobileTransition === 'push' && mobilePushFromHome
              ? 'pointer-events-none ios-home-push-out'
              : mobileTransition === 'pop'
                ? 'ios-home-pop-in'
                : mobileView === 'note'
                  ? 'pointer-events-none invisible'
                  : ''
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 z-10 h-[max(3.25rem,calc(env(safe-area-inset-top)+1.5rem))] edge-fade-top-mobile"
          />
          <main
            ref={mobileHomeRef}
            onScroll={handleMobileHomeScroll}
            className="flex-1 overflow-y-auto px-5 pt-[max(2.6rem,calc(env(safe-area-inset-top)+1.5rem))] pb-[max(7rem,calc(env(safe-area-inset-bottom)+5.5rem))] bg-black"
          >
            {!isMobileFiltering && (
              <section className="space-y-4 text-[15.5px] leading-[1.62] text-[#E5E5EA]">
                <h1 className="flex items-start gap-2.5 text-[30px] font-bold tracking-[-0.025em] leading-[1.16] text-[#F5F5F7] mb-4">
                  <span
                    aria-hidden="true"
                    className="text-[28px] leading-none mt-[2px] shrink-0"
                  >
                    {homeNote.emoji}
                  </span>
                  <span>{homeNote.title}</span>
                </h1>

                <p>
                  <InlineParts
                    parts={homeNote.blocks[0].parts}
                    onSelectNote={selectNote}
                  />
                </p>

                <p>
                  <InlineParts
                    parts={homeNote.blocks[1].parts}
                    onSelectNote={selectNote}
                  />
                </p>

                <p className="pt-1 text-[#D1D1D6]">
                  {homeNote.blocks[5].text}
                </p>

                <p className="pt-0.5">
                  <InlineParts
                    parts={homeNote.blocks[6].parts}
                    onSelectNote={selectNote}
                  />
                </p>

                <div aria-hidden="true" className="pt-1">
                  <div className="h-px w-full bg-white/[0.1]" />
                </div>
              </section>
            )}

            <div className={isMobileFiltering ? 'space-y-6 pt-2' : 'space-y-6 pt-4'}>
              {mobileHomeFolders.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[14px] text-[#8E8E93]">No matching notes.</p>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-2.5 text-[13.5px] text-[#EAB308] active:text-[#FACC15] cursor-pointer"
                    >
                      Clear search
                    </button>
                  )}
                </div>
              ) : (
                mobileHomeFolders.map((folder) => (
                  <section key={folder.id} className="space-y-2.5">
                    <h2 className="px-1 text-[19px] font-bold tracking-[-0.015em] text-[#F5F5F7]">
                      {folder.label}
                    </h2>

                    <div className="rounded-[22px] bg-[#1C1C1E] overflow-hidden">
                      {folder.notes.map((note, idx) => {
                        const hasDivider = idx < folder.notes.length - 1
                        return (
                          <div key={note.id}>
                            <button
                              type="button"
                              onClick={() => selectNote(note.id)}
                              className="w-full text-left px-4 py-3.5 active:bg-white/[0.08] transition-colors cursor-pointer flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 text-[16px] font-semibold text-[#F5F5F7]">
                                  <span
                                    aria-hidden="true"
                                    className="text-[15px] shrink-0"
                                  >
                                    {note.emoji}
                                  </span>
                                  <span className="truncate">{note.title}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-0.5 text-[14px] text-[#98989D] truncate">
                                  <span className="shrink-0">{note.dateShort}</span>
                                  <span className="truncate text-[#8E8E93]">
                                    {note.preview}
                                  </span>
                                </div>
                              </div>
                              <svg
                                viewBox="0 0 16 16"
                                fill="none"
                                className="w-3.5 h-3.5 text-[#48484A] shrink-0"
                                aria-hidden="true"
                              >
                                <path
                                  d="M6 3.5L10.5 8L6 12.5"
                                  stroke="currentColor"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                            {hasDivider && (
                              <div
                                aria-hidden="true"
                                className="ml-4 h-px bg-white/[0.08]"
                              />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </section>
                ))
              )}
            </div>
          </main>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 z-10 h-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] edge-fade-bottom-mobile-note"
          />

          {/* Bottom-right Elastic Jelly Liquid Glass Search (Circle -> Full-Width Pill) */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 px-4 pb-[max(0.85rem,calc(env(safe-area-inset-bottom)+0.35rem))] flex justify-end">
            <div
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) setMobileSearchAnim(null)
              }}
              className={`pointer-events-auto liquid-glass h-[48px] rounded-full flex items-center ${
                mobileView === 'home' && !suppressSearchSpring ? 'liquid-glass-spring' : ''
              } ${
                mobileSearchOpen
                  ? 'w-full px-4 gap-2.5 border-white/[0.22]'
                  : 'w-[48px] justify-center liquid-glass-interactive'
              } ${
                mobileSearchAnim === 'open'
                  ? 'liquid-jelly-open'
                  : mobileSearchAnim === 'close'
                    ? 'liquid-jelly-close'
                    : ''
              }`}
            >
              {mobileSearchOpen ? (
                <>
                  <SearchIcon className="w-4 h-4 text-[#D1D1D6] shrink-0" />
                  <input
                    ref={mobileSearchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes..."
                    aria-label="Search notes"
                    className="w-full bg-transparent text-[16px] text-[#F5F5F7] placeholder-[#8E8E93] focus:outline-none transition-opacity duration-200"
                  />
                  <button
                    type="button"
                    onClick={closeOrClearMobileSearch}
                    aria-label={searchQuery ? 'Clear search' : 'Close search'}
                    className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[13px] text-[#AEAEB2] active:text-white active:bg-white/[0.1] shrink-0 cursor-pointer"
                  >
                    ✕
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={openMobileSearch}
                  aria-label="Search notes"
                  className="w-full h-full inline-flex items-center justify-center text-[#F5F5F7] cursor-pointer"
                >
                  <SearchIcon className="w-[18px] h-[18px] text-[#F5F5F7] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE NOTE READER OVERLAY */}
        {(mobileView === 'note' || mobileTransition === 'pop') && (
          <div
            key={`note-${mobileOverlayNoteId}`}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget && mobileTransition) {
                if (navTransitionTimerRef.current) {
                  clearTimeout(navTransitionTimerRef.current)
                  navTransitionTimerRef.current = null
                }
                setMobileTransition(null)
              }
            }}
            className={`absolute inset-0 z-10 flex flex-col h-full w-full bg-black ${
              mobileTransition === 'push'
                ? 'ios-note-push-in'
                : mobileTransition === 'pop'
                  ? 'pointer-events-none ios-note-pop-out'
                  : ''
            }`}
          >
            <header className="pointer-events-none absolute top-0 inset-x-0 z-20 edge-fade-top-mobile flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-7">
              <button
                type="button"
                onClick={openMobileHome}
                aria-label="Back to home"
                className="pointer-events-auto liquid-glass liquid-glass-interactive w-[42px] h-[42px] rounded-full inline-flex items-center justify-center text-[#F5F5F7] cursor-pointer"
              >
                <BackChevron />
              </button>

              <button
                type="button"
                onClick={copyActiveNoteLink}
                onAnimationEnd={(e) => {
                  if (e.target === e.currentTarget) setShareMorphAnim(null)
                }}
                aria-label="Copy link to this note"
                className={`pointer-events-auto liquid-glass liquid-glass-spring liquid-glass-interactive h-[42px] rounded-full inline-flex items-center justify-center whitespace-nowrap text-[#F5F5F7] cursor-pointer ${
                  isCopied ? 'w-[98px] px-3 gap-1.5 border-white/[0.22]' : 'w-[42px]'
                } ${
                  shareMorphAnim === 'open'
                    ? 'liquid-jelly-open'
                    : shareMorphAnim === 'close'
                      ? 'liquid-jelly-close'
                      : ''
                }`}
              >
                {isCopied ? (
                  <>
                    <CheckIcon className="w-4 h-4 shrink-0 text-[#EAB308] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]" />
                    <span className="text-[13px] font-medium text-[#F5F5F7]">
                      Copied
                    </span>
                  </>
                ) : (
                  <ShareIcon />
                )}
              </button>
            </header>

            <main
              ref={mobileReaderRef}
              className="flex-1 overflow-y-auto bg-black"
            >
              <NoteContent
                note={NOTES[mobileOverlayNoteId] || activeNote}
                onSelectNote={selectNote}
              />
              <div className="w-full max-w-[660px] mx-auto px-5 sm:px-9 -mt-12 pb-[max(6.25rem,calc(env(safe-area-inset-bottom)+4.75rem))]">
                <div className="border-t border-white/[0.08] pt-5 flex items-center justify-between text-[13.5px]">
                  <button
                    type="button"
                    onClick={openMobileHome}
                    className="text-[#98989D] active:text-[#F5F5F7] transition-colors cursor-pointer"
                  >
                    ← all notes
                  </button>
                  <button
                    type="button"
                    onClick={copyActiveNoteLink}
                    className="text-[#EAB308] active:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    {isCopied ? '✓ copied' : 'copy link'}
                  </button>
                </div>
              </div>
            </main>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-[max(5.25rem,calc(env(safe-area-inset-bottom)+4.25rem))] edge-fade-bottom-mobile-note"
            />
          </div>
        )}
      </div>
    </div>
  )
}
