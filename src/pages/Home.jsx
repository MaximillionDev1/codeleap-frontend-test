import { useState, useEffect, useCallback } from 'react'
import { useUser } from '../context/UserContext'
import { getPosts, createPost, updatePost, deletePost } from '../services/api'
import { useAsync } from '../hooks/useAsync'
import CreatePostForm from '../components/CreatePostForm'
import PostCard from '../components/PostCard'
import EditPostModal from '../components/EditPostModal'
import DeletePostModal from '../components/DeletePostModal'
import ErrorBanner from '../components/ErrorBanner'

function sortByNewest(posts) {
  return [...posts].sort(
    (a, b) => new Date(b.created_datetime) - new Date(a.created_datetime)
  )
}

export default function Home() {
  const { username } = useUser()

  const [posts, setPosts] = useState([])
  const [editTarget, setEditTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  const [runFetch, fetchLoading, fetchError, clearFetchError] = useAsync(
    useCallback(() => getPosts(), [])
  )
  const [runCreate, createLoading, createError, clearCreateError] = useAsync(
    useCallback((payload) => createPost(payload), [])
  )
  const [runUpdate, updateLoading, updateError] = useAsync(
    useCallback((id, payload) => updatePost(id, payload), [])
  )

  useEffect(() => {
    loadPosts()
  }, [])

  async function loadPosts() {
    const data = await runFetch()
    if (data) setPosts(sortByNewest(data.results || []))
  }

  async function handleCreate({ title, content }) {
    const newPost = await runCreate({ username, title, content })
    if (newPost) setPosts((prev) => [newPost, ...prev])
  }

  async function handleSaveEdit(id, payload) {
    const updated = await runUpdate(id, payload)
    if (updated) {
      setPosts((prev) => prev.map((p) => (p.id === id ? updated : p)))
      setEditTarget(null)
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return
    try {
      setDeleteLoading(true)
      setDeleteError(null)
      await deletePost(deleteTarget.id)
      setPosts((prev) => prev.filter((p) => p.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch (err) {
      console.error(err)
      setDeleteError(err.message || 'Failed to delete post.')
    } finally {
      setDeleteLoading(false)
    }
  }

  function handleCancelDelete() {
    setDeleteTarget(null)
    setDeleteError(null)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <span className="navbar__title">CodeLeap Network</span>
      </nav>

      <main className="posts-wrapper">
        <CreatePostForm onSubmit={handleCreate} loading={createLoading} />

        {createError && (
          <ErrorBanner
            message={"Failed to create post: " + createError}
            onDismiss={clearCreateError}
          />
        )}

        {fetchLoading && <p className="status-msg status-msg--loading">Loading posts...</p>}

        {fetchError && (
          <ErrorBanner
            message={"Failed to load posts: " + fetchError}
            onDismiss={clearFetchError}
          />
        )}

        {!fetchLoading && !fetchError && posts.length === 0 && (
          <p className="status-msg">No posts yet. Be the first to post!</p>
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={setEditTarget}
            onDelete={setDeleteTarget}
          />
        ))}
      </main>

      {editTarget && (
        <EditPostModal
          post={editTarget}
          onSave={handleSaveEdit}
          onCancel={() => setEditTarget(null)}
          loading={updateLoading}
          error={updateError}
        />
      )}

      {deleteTarget && (
        <DeletePostModal
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          loading={deleteLoading}
          error={deleteError}
        />
      )}
    </div>
  )
}
