import { FOLDERS } from './folders'
import { PINNED_NOTES } from './pinnedNotes'
import { WORK_NOTES } from './workNotes'
import { EXTRA_NOTES } from './extraNotes'
import { WRITING_NOTES } from './writingNotes'

export { FOLDERS }

export const NOTES = {
  ...PINNED_NOTES,
  ...WORK_NOTES,
  ...WRITING_NOTES,
  ...EXTRA_NOTES,
}

export const ALL_NOTE_IDS = FOLDERS.flatMap((f) => f.noteIds)

export function noteMatchesQuery(note, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  if (note.title.toLowerCase().includes(q)) return true
  if (note.preview.toLowerCase().includes(q)) return true
  for (const block of note.blocks) {
    if (block.text && block.text.toLowerCase().includes(q)) return true
    if (block.parts) {
      if (block.parts.some((p) => p.text.toLowerCase().includes(q))) return true
    }
    if (block.items) {
      for (const item of block.items) {
        if (item.some((p) => p.text.toLowerCase().includes(q))) return true
      }
    }
  }
  return false
}
