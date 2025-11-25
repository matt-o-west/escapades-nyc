// app/components/NotesManager.tsx

import { useState, useEffect } from 'react'
import { getNotes, createNote, deleteNote, type Note } from '@/api/api'

export function NotesManager() {
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = async () => {
    try {
      const data = await getNotes()
      setNotes(data.notes)
    } catch (err) {
      console.error('Failed to load notes:', err)
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    setLoading(true)
    try {
      await createNote(title, content)
      setTitle('')
      setContent('')
      await loadNotes()
    } catch (err) {
      console.error('Failed to create note:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (noteId: string) => {
    try {
      await deleteNote(noteId)
      await loadNotes()
    } catch (err) {
      console.error('Failed to delete note:', err)
    }
  }

  return (
    <div className="notes-manager">
      <h3>Trip Notes</h3>

      <form onSubmit={handleCreate} className="create-note-form">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          className="input"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Note content"
          rows={3}
          className="textarea"
        />
        <button type="submit" disabled={loading} className="button">
          {loading ? 'Adding...' : 'Add Note'}
        </button>
      </form>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="empty-state">No notes yet. Add one above!</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <h4>{note.title}</h4>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </div>
              <p className="note-content">{note.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
