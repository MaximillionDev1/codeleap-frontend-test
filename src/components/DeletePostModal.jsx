import { useEffect } from 'react'

export default function DeletePostModal({ onConfirm, onCancel, loading, error }) {
  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && !loading) onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [loading, onCancel])

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && !loading && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
        <h2 className="modal__title" id="delete-modal-title">
          Are you sure you want to delete this item?
        </h2>

        {error && <p className="modal__error">{error}</p>}

        <div className="modal__actions">
          <button className="btn btn--outline" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className="btn btn--danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
