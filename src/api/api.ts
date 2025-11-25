// app/lib/api.ts

const API_URLS = {
  images: 'http://localhost:8000',
  budget: 'http://localhost:8001',
  notes: 'http://localhost:8002',
  weather: 'http://localhost:8003',
}

// ============================================
// WEATHER SERVICE
// ============================================

export interface Weather {
  location: string
  temperature: number
  feels_like: number
  description: string
  humidity: number
  wind_speed: number
  icon: string
}

export async function getCurrentWeather(
  city: string = 'New York',
  state: string = 'NY'
): Promise<Weather> {
  const response = await fetch(
    `${API_URLS.weather}/weather/current?city=${encodeURIComponent(city)}&state=${state}`
  )
  if (!response.ok) throw new Error('Failed to fetch weather')
  return response.json()
}

export interface ForecastDay {
  date: string
  temp_high: number
  temp_low: number
  description: string
  icon: string
}

export interface Forecast {
  location: string
  forecast: ForecastDay[]
}

export async function getWeatherForecast(
  city: string = 'New York',
  state: string = 'NY',
  days: number = 3
): Promise<Forecast> {
  const response = await fetch(
    `${API_URLS.weather}/weather/forecast?city=${encodeURIComponent(city)}&state=${state}&days=${days}`
  )
  if (!response.ok) throw new Error('Failed to fetch forecast')
  return response.json()
}

// ============================================
// IMAGE SERVICE
// ============================================

export interface ImageData {
  id: string
  url: string
  description: string | null
  alt_description: string | null
}

export interface ImagesResponse {
  images: ImageData[]
  query: string
  count: number
  format: string
}

export async function getImages(
  query: string,
  count: number = 3,
  format: string = 'small'
): Promise<ImagesResponse> {
  const response = await fetch(
    `${API_URLS.images}/images?query=${encodeURIComponent(query)}&count=${count}&format=${format}`
  )
  if (!response.ok) throw new Error('Failed to fetch images')
  return response.json()
}

// ============================================
// BUDGET SERVICE
// ============================================

export interface ActivityItem {
  name: string
  price: number
  category: string
}

export interface BudgetResponse {
  total: number
  by_category: Record<string, number>
  breakdown: Array<{
    name: string
    price: number
    category: string
  }>
  activity_count: number
}

export async function calculateBudget(
  activities: ActivityItem[]
): Promise<BudgetResponse> {
  const response = await fetch(`${API_URLS.budget}/budget/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ activities }),
  })
  if (!response.ok) throw new Error('Failed to calculate budget')
  return response.json()
}

export async function getBudgetCategories(): Promise<{ categories: string[] }> {
  const response = await fetch(`${API_URLS.budget}/budget/categories`)
  if (!response.ok) throw new Error('Failed to fetch categories')
  return response.json()
}

// ============================================
// NOTES SERVICE
// ============================================

export interface Note {
  id: string
  title: string
  content: string
}

export interface NotesListResponse {
  notes: Note[]
  count: number
}

export async function createNote(
  title: string,
  content: string
): Promise<Note> {
  const response = await fetch(`${API_URLS.notes}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  })
  if (!response.ok) throw new Error('Failed to create note')
  return response.json()
}

export async function getNotes(): Promise<NotesListResponse> {
  const response = await fetch(`${API_URLS.notes}/notes`)
  if (!response.ok) throw new Error('Failed to fetch notes')
  return response.json()
}

export async function getNote(noteId: string): Promise<Note> {
  const response = await fetch(`${API_URLS.notes}/notes/${noteId}`)
  if (!response.ok) throw new Error('Failed to fetch note')
  return response.json()
}

export async function updateNote(
  noteId: string,
  updates: { title?: string; content?: string }
): Promise<Note> {
  const response = await fetch(`${API_URLS.notes}/notes/${noteId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  if (!response.ok) throw new Error('Failed to update note')
  return response.json()
}

export async function deleteNote(noteId: string): Promise<{ message: string }> {
  const response = await fetch(`${API_URLS.notes}/notes/${noteId}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error('Failed to delete note')
  return response.json()
}