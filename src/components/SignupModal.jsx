import { useState } from 'react'
import { useUser } from '../context/UserContext'

export default function SignupModal({ onEnter }) {
  const [value, setValue] = useState('')
  const { setUsername } = useUser()

  function handleSubmit() {
    if (!value.trim()) return
    setUsername(value.trim())
    onEnter()
  }

  return (
    <div className="overlay">
      <div className="modal">
        <h2 className="modal__title">Welcome to CodeLeap network!</h2>
        <div className="field">
          <label htmlFor="username">Please enter your username</label>
          <input
            id="username"
            type="text"
            placeholder="John doe"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            autoFocus
          />
        </div>
        <div className="modal__actions">
          <button
            className="btn btn--primary"
            onClick={handleSubmit}
            disabled={!value.trim()}
          >
            ENTER
          </button>
        </div>
      </div>
    </div>
  )
}
