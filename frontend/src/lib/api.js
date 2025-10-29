import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

let authToken = localStorage.getItem('authToken') || null
let authUser = null
try { authUser = JSON.parse(localStorage.getItem('authUser') || 'null') } catch {}

export function setAuth(token, user) {
  authToken = token
  authUser = user
  if (token) localStorage.setItem('authToken', token); else localStorage.removeItem('authToken')
  if (user) localStorage.setItem('authUser', JSON.stringify(user)); else localStorage.removeItem('authUser')
}

export function getAuth() {
  return { token: authToken, user: authUser }
}

export function signOut() {
  setAuth(null, null)
}

const api = axios.create({ baseURL: API_URL })
api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`
  }
  return config
})

// Auth
export async function signup({ name, email, password }) {
  const { data } = await api.post('/auth/signup', { name, email, password })
  setAuth(data.token, data.user)
  return data
}

export async function signin({ email, password }) {
  const { data } = await api.post('/auth/signin', { email, password })
  setAuth(data.token, data.user)
  return data
}

export async function me() {
  const { data } = await api.get('/auth/me')
  return data
}

// Clubs
export async function getClubs() {
  const { data } = await api.get('/clubs')
  return data
}

export async function getClub(id) {
  const { data } = await api.get(`/clubs/${id}`)
  return data
}

export async function joinClub(id) {
  const { data } = await api.post(`/clubs/${id}/join`)
  return data
}

export async function leaveClub(id) {
  const { data } = await api.post(`/clubs/${id}/leave`)
  return data
}
