const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function apiFetch(endpoint, options = {}) {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "API request failed");
  }

  return res.json();
}

export async function signupUser(userData) {
  return apiFetch("/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
}

export async function loginUser(credentials) {
  return apiFetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
}

export async function getUserProfile(token) {
  return apiFetch("/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateUserProfile(token, updateData) {
  return apiFetch("/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updateData),
  });
}

export async function fetchInternships(token, filters = {}) {
  const params = new URLSearchParams(filters).toString();
  return apiFetch(`/internships?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
