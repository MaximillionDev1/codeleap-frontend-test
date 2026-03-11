/**
 * Reusable pair of Title + Content fields shared by both
 * CreatePostForm and EditPostModal, keeping the markup DRY.
 */
export default function PostFields({ title, content, onTitleChange, onContentChange, idPrefix }) {
  return (
    <>
      <div className="field">
        <label htmlFor={`${idPrefix}-title`}>Title</label>
        <input
          id={`${idPrefix}-title`}
          type="text"
          placeholder="Hello world"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor={`${idPrefix}-content`}>Content</label>
        <textarea
          id={`${idPrefix}-content`}
          placeholder="Content here"
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
        />
      </div>
    </>
  )
}
