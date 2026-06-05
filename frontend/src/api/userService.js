import api from './axios'

// GET /user — fetch user profile from backend
export const getUser = () => api.get('/user')

// PUT /user — update user preferences stored on backend
export const updateUser = (data) => api.put('/user', data)
