import { useUser } from '../context/UserContext'

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

export default function PostCard({ post, onEdit, onDelete }) {
  const { username } = useUser()
  const isOwner = post.username === username

  return (
    <div className="post-card">
      <div className="post-card__header">
        <span className="post-card__header-title">{post.title}</span>
        {isOwner && (
          <div className="post-card__actions">
            <button
              className="post-card__icon-btn"
              onClick={() => onDelete(post)}
              aria-label="Delete post"
            >
              <TrashIcon />
            </button>
            <button
              className="post-card__icon-btn"
              onClick={() => onEdit(post)}
              aria-label="Edit post"
            >
              <EditIcon />
            </button>
          </div>
        )}
      </div>
      <div className="post-card__body">
        <div className="post-card__meta">
          <span className="post-card__username">@{post.username}</span>
          <span className="post-card__date">{formatDate(post.created_datetime)}</span>
        </div>
        <p className="post-card__content">{post.content}</p>
      </div>
    </div>
  )
}
