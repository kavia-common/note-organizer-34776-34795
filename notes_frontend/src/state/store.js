import { loadNotes, saveNotes } from '../utils/storage'

// Simple incremental ID generator using timestamp + counter
let counter = 0
function genId() {
  counter += 1
  return `n_${Date.now()}_${counter}`
}

class NotesStore {
  constructor() {
    this.notes = loadNotes()
    this.activeId = this.notes[0]?.id || null
    this.subs = new Set()
  }

  // PUBLIC_INTERFACE
  subscribe(fn) {
    /** Subscribe to store changes; returns unsubscribe function */
    this.subs.add(fn)
    return () => this.subs.delete(fn)
  }

  notify() {
    saveNotes(this.notes)
    for (const fn of this.subs) {
      try { fn(this.getState()) } catch { /* ignore */ }
    }
  }

  // PUBLIC_INTERFACE
  getState() {
    /** Get a snapshot of current state */
    return {
      notes: [...this.notes],
      activeId: this.activeId
    }
  }

  // PUBLIC_INTERFACE
  setActive(id) {
    /** Set the active note id */
    this.activeId = id
    this.notify()
  }

  // PUBLIC_INTERFACE
  createNote() {
    /** Create a new untitled note and select it */
    const note = {
      id: genId(),
      title: 'Untitled',
      content: '',
      updatedAt: Date.now()
    }
    this.notes.unshift(note)
    this.activeId = note.id
    this.notify()
    return note
  }

  // PUBLIC_INTERFACE
  updateNote(id, patch) {
    /** Update title/content of a note; triggers persistence */
    const idx = this.notes.findIndex(n => n.id === id)
    if (idx === -1) return
    this.notes[idx] = { ...this.notes[idx], ...patch, updatedAt: Date.now() }
    this.notify()
  }

  // PUBLIC_INTERFACE
  deleteNote(id) {
    /** Delete a note; set next active if needed with confirmation handled upstream */
    const idx = this.notes.findIndex(n => n.id === id)
    if (idx === -1) return
    this.notes.splice(idx, 1)
    if (this.activeId === id) {
      this.activeId = this.notes[0]?.id || null
    }
    this.notify()
  }

  // PUBLIC_INTERFACE
  getActiveNote() {
    /** Return active note object or null */
    return this.notes.find(n => n.id === this.activeId) || null
  }
}

export const store = new NotesStore()
