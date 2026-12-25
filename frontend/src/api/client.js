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

  // DELETE (204) and similar responses have no body to parse.
  if (response.status === 204) {
    return null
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

export function getCompanies() {
  return authedFetch("/companies")
}

export function getPracticeQuestions() {
  return authedFetch("/practice-questions")
}

export function createPracticeQuestion(data) {
  return authedFetch("/practice-questions", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export function updatePracticeQuestion(id, isCompleted) {
  return authedFetch(`/practice-questions/${id}`, {
    method: "PUT",
    body: JSON.stringify({ is_completed: isCompleted }),
  })
}

export function deletePracticeQuestion(id) {
  return authedFetch(`/practice-questions/${id}`, {
    method: "DELETE",
  })
}
export function getOpportunities() {
  return authedFetch("/opportunities")
}

export function createOpportunity(data) {
  return authedFetch("/opportunities", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export function deleteOpportunity(id) {
  return authedFetch(`/opportunities/${id}`, {
    method: "DELETE",
  })
}

export function getApplications() {
  return authedFetch("/applications")
}

export function createApplication(data) {
  return authedFetch("/applications", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export function updateApplication(id, data) {
  return authedFetch(`/applications/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  })
}

export function deleteApplication(id) {
  return authedFetch(`/applications/${id}`, {
    method: "DELETE",
  })
}
export function getMockTests() {
  return authedFetch("/mock-tests")
}

export function getMockTestDetail(id) {
  return authedFetch(`/mock-tests/${id}`)
}

export function submitMockTest(id, answers, timeTakenSeconds) {
  return authedFetch(`/mock-tests/${id}/submit`, {
    method: "POST",
    body: JSON.stringify({ answers, time_taken_seconds: timeTakenSeconds }),
  })
}

export function getMockTestHistory() {
  return authedFetch("/mock-tests/attempts/history")
}
export function getTodayTasks() {
  return authedFetch("/planner/today")
}

export function addPlannerTask(data) {
  return authedFetch("/planner/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export function togglePlannerTask(id) {
  return authedFetch(`/planner/tasks/${id}/toggle`, {
    method: "PUT",
  })
}

export function deletePlannerTask(id) {
  return authedFetch(`/planner/tasks/${id}`, {
    method: "DELETE",
  })
}

export function getStreak() {
  return authedFetch("/planner/streak")
}
export function getDashboardSummary() {
  return authedFetch("/dashboard/summary")
}