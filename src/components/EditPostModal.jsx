import { useState, useEffect } from 'react'
import PostFields from './PostFields'

export default function EditPostModal({ post, onSave, onCancel, loading, error }) {
  const [title, setTitle] = useState(post.title)
  const [content, setContent] = useState(post.content)

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && !loading) onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [loading, onCancel])

  async function handleSave() {
    if (!title.trim() || !content.trim()) return
    await onSave(post.id, { title: title.trim(), content: content.trim() })
  }

  const isValid = title.trim() && content.trim()

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && !loading && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="edit-modal-title">
        <h2 className="modal__title" id="edit-modal-title">Edit item</h2>

        <PostFields
          idPrefix="edit"
          title={title}
          content={content}
          onTitleChange={setTitle}
          onContentChange={setContent}
        />

        {error && <p className="modal__error">{error}</p>}

        <div className="modal__actions">
          <button className="btn btn--outline" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button
            className="btn btn--primary"
            onClick={handleSave}
            disabled={!isValid || loading}
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
