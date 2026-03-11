const BASE_URL = 'https://dev.codeleap.co.uk/careers/'

/**
 * Shared fetch wrapper. Throws a descriptive Error on non-2xx responses
 * so callers don't need to check response.ok themselves.
 */
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`[${response.status}] ${text || response.statusText}`)
  }

  // DELETE returns 204 No Content — no JSON to parse
  if (response.status === 204) return null

  return response.json()
}

export async function getPosts() {
  return request(BASE_URL)
}

export async function createPost({ username, title, content }) {
  return request(BASE_URL, {
    method: 'POST',
    body: JSON.stringify({ username, title, content }),
  })
}

export async function updatePost(id, { title, content }) {
  return request(`${BASE_URL}${id}/`, {
    method: 'PATCH',
    body: JSON.stringify({ title, content }),
  })
}

export async function deletePost(id) {
  return request(`${BASE_URL}${id}/`, { method: 'DELETE' })
}
