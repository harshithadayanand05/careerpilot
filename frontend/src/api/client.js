const API_BASE_URL = "http://127.0.0.1:8000"

export async function getHealth() {
  const response = await fetch(`${API_BASE_URL}/health`)
  if (!response.ok) {
    throw new Error("Failed to reach the backend")
  }
  return response.json()
}

export async function loginRequest(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.detail || "Login failed")
  }

  return response.json()
}

// Attaches the saved token to every request automatically.
async function authedFetch(path, options = {}) {
  const token = localStorage.getItem("access_token")

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.detail || "Request failed")
  }

  return response.json()
}

export function getProfile() {
  return authedFetch("/profile")
}

export function updateProfile(data) {
  return authedFetch("/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  })
}