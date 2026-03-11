import { useState, useCallback } from 'react'

/**
 * Wraps an async function with loading and error state.
 * Eliminates the repetitive try/catch/finally pattern across Home.jsx.
 *
 * Returns: [run, loading, error, clearError]
 *
 * Usage:
 *   const [run, loading, error, clearError] = useAsync(myApiCall)
 *   await run(arg1, arg2)
 */
export function useAsync(asyncFn) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const run = useCallback(
    async (...args) => {
      try {
        setLoading(true)
        setError(null)
        return await asyncFn(...args)
      } catch (err) {
        console.error(err)
        setError(err.message || 'Something went wrong.')
        return null
      } finally {
        setLoading(false)
      }
    },
    [asyncFn]
  )

  const clearError = useCallback(() => setError(null), [])

  return [run, loading, error, clearError]
}
