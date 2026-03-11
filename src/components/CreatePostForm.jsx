import { useState } from 'react'
import PostFields from './PostFields'

export default function CreatePostForm({ onSubmit, loading }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  async function handleSubmit() {
    if (!title.trim() || !content.trim()) return
    await onSubmit({ title: title.trim(), content: content.trim() })
    setTitle('')
    setContent('')
  }

  const isValid = title.trim() && content.trim()

  return (
    <div className="create-form">
      <h2 className="create-form__title">What's on your mind?</h2>

      <PostFields
        idPrefix="create"
        title={title}
        content={content}
        onTitleChange={setTitle}
        onContentChange={setContent}
      />

      <div className="create-form__actions">
        <button
          className="btn btn--primary"
          onClick={handleSubmit}
          disabled={!isValid || loading}
        >
          {loading ? 'Creating...' : 'CREATE'}
        </button>
      </div>
    </div>
  )
}
