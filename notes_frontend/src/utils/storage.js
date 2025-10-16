const STORAGE_KEY = 'notes_app_v1'

// PUBLIC_INTERFACE
export function loadNotes() {
  /** Load notes array from localStorage; returns [] if none or invalid */
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    if (Array.isArray(data)) return data
    return []
  } catch (e) {
    console.warn('Failed to parse notes from storage', e)
    return []
  }
}

// PUBLIC_INTERFACE
export function saveNotes(notes) {
  /** Persist notes array to localStorage safely */
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes || []))
  } catch (e) {
    console.warn('Failed to save notes to storage', e)
  }
}
