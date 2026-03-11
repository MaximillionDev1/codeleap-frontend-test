/**
 * Displays an inline error message. Used in place of alert() throughout the app.
 * Accepts an optional onDismiss callback to let the user clear the message.
 */
export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null

  return (
    <div className="error-banner" role="alert">
      <span>{message}</span>
      {onDismiss && (
        <button className="error-banner__dismiss" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      )}
    </div>
  )
}
