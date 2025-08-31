// API service for future backend integration
import axios from './axios'

// Workspace API endpoints
export const workspaceAPI = {
  // Get all workspaces for a user
  getWorkspaces: () => axios.get('/workspaces'),
  
  // Get workspace by ID
  getWorkspace: (id) => axios.get(`/workspaces/${id}`),
  
  // Create new workspace
  createWorkspace: (data) => axios.post('/workspaces', data),
  
  // Update workspace
  updateWorkspace: (id, data) => axios.put(`/workspaces/${id}`, data),
  
  // Delete workspace
  deleteWorkspace: (id) => axios.delete(`/workspaces/${id}`)
}

// Channel API endpoints
export const channelAPI = {
  // Get channels for a workspace
  getChannels: (workspaceId) => axios.get(`/workspaces/${workspaceId}/channels`),
  
  // Create new channel
  createChannel: (workspaceId, data) => axios.post(`/workspaces/${workspaceId}/channels`, data),
  
  // Get channel messages
  getMessages: (workspaceId, channelId) => axios.get(`/workspaces/${workspaceId}/channels/${channelId}/messages`),
  
  // Send message to channel
  sendMessage: (workspaceId, channelId, data) => axios.post(`/workspaces/${workspaceId}/channels/${channelId}/messages`, data)
}

// Direct Message API endpoints
export const directMessageAPI = {
  // Get direct messages for a workspace
  getDirectMessages: (workspaceId) => axios.get(`/workspaces/${workspaceId}/direct-messages`),
  
  // Create new direct message
  createDirectMessage: (workspaceId, data) => axios.post(`/workspaces/${workspaceId}/direct-messages`, data),
  
  // Get direct message conversation
  getConversation: (workspaceId, dmId) => axios.get(`/workspaces/${workspaceId}/direct-messages/${dmId}`),
  
  // Send direct message
  sendDirectMessage: (workspaceId, dmId, data) => axios.post(`/workspaces/${workspaceId}/direct-messages/${dmId}/messages`, data)
}

// Member API endpoints
export const memberAPI = {
  // Get workspace members
  getMembers: (workspaceId) => axios.get(`/workspaces/${workspaceId}/members`),
  
  // Add member to workspace
  addMember: (workspaceId, data) => axios.post(`/workspaces/${workspaceId}/members`, data),
  
  // Remove member from workspace
  removeMember: (workspaceId, memberId) => axios.delete(`/workspaces/${workspaceId}/members/${memberId}`),
  
  // Update member status
  updateMemberStatus: (workspaceId, memberId, data) => axios.patch(`/workspaces/${workspaceId}/members/${memberId}`, data)
}

// Auth API endpoints
export const authAPI = {
  // Login
  login: (credentials) => axios.post('/auth/login', credentials),
  
  // Register
  register: (data) => axios.post('/auth/register', data),
  
  // Logout
  logout: () => axios.post('/auth/logout'),
  
  // Refresh token
  refreshToken: () => axios.post('/auth/refresh'),
  
  // Get current user
  getCurrentUser: () => axios.get('/auth/me')
}

// Error handler
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    console.error('API Error:', error.response.data)
    return error.response.data.message || 'An error occurred'
  } else if (error.request) {
    // Request made but no response
    console.error('Network Error:', error.request)
    return 'Network error. Please check your connection.'
  } else {
    // Something else happened
    console.error('Error:', error.message)
    return 'An unexpected error occurred'
  }
}

// Success handler
export const handleAPISuccess = (response) => {
  console.log('API Success:', response.data)
  return response.data
}
