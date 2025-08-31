import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWorkspaceStore = defineStore('workspace', () => {
  // State
  const workspaces = ref([])
  const currentWorkspaceId = ref(null)
  const currentChannelId = ref(null)
  const currentDirectMessageId = ref(null)

  // Getters
  const currentWorkspace = computed(() => 
    workspaces.value.find(w => w.id === currentWorkspaceId.value)
  )
  
  const currentChannel = computed(() => 
    currentWorkspace.value?.channels.find(c => c.id === currentChannelId.value)
  )
  
  const currentDirectMessage = computed(() => 
    currentWorkspace.value?.directMessages.find(dm => dm.id === currentDirectMessageId.value)
  )

  // Actions
  const initializeWorkspaces = () => {
    const savedWorkspaces = localStorage.getItem('whistle-it-workspaces')
    if (savedWorkspaces) {
      workspaces.value = JSON.parse(savedWorkspaces)
    } else {
      // Create default workspaces
      createDefaultWorkspaces()
    }
    
    // Set first workspace as current if none selected
    if (!currentWorkspaceId.value && workspaces.value.length > 0) {
      currentWorkspaceId.value = workspaces.value[0].id
    }
  }

  const createDefaultWorkspaces = () => {
    const defaultWorkspaces = [
      {
        id: 'ws-1',
        name: 'Design Team',
        shortName: 'DT',
        color: '#4CAF50',
        channels: [
          {
            id: 'ch-1',
            name: 'general',
            messages: [
              {
                id: 'msg-1',
                userId: 'user-1',
                username: 'Ahmed Hassan',
                content: 'Hello everyone! Welcome to the Design Team workspace.',
                timestamp: new Date().toISOString(),
                avatar: 'AH'
              },
              {
                id: 'msg-2',
                userId: 'user-2',
                username: 'Sarah Khan',
                content: 'Hi Ahmed! Excited to work with this team.',
                timestamp: new Date(Date.now() - 300000).toISOString(),
                avatar: 'SK'
              }
            ]
          },
          {
            id: 'ch-2',
            name: 'design-reviews',
            messages: [
              {
                id: 'msg-3',
                userId: 'user-3',
                username: 'Ali Raza',
                content: 'Let\'s review the new logo design today.',
                timestamp: new Date(Date.now() - 600000).toISOString(),
                avatar: 'AR'
              }
            ]
          }
        ],
        members: [
          { id: 'user-1', name: 'Ahmed Hassan', avatar: 'AH', status: 'online' },
          { id: 'user-2', name: 'Sarah Khan', avatar: 'SK', status: 'online' },
          { id: 'user-3', name: 'Ali Raza', avatar: 'AR', status: 'away' },
          { id: 'user-4', name: 'Fatima Ali', avatar: 'FA', status: 'offline' }
        ],
        directMessages: [
          {
            id: 'dm-1',
            participants: ['user-1', 'user-2'],
            messages: [
              {
                id: 'dm-msg-1',
                userId: 'user-1',
                username: 'Ahmed Hassan',
                content: 'Hey Sarah, can you review the new design?',
                timestamp: new Date().toISOString(),
                avatar: 'AH'
              },
              {
                id: 'dm-msg-2',
                userId: 'user-2',
                username: 'Sarah Khan',
                content: 'Sure Ahmed! I\'ll take a look at it.',
                timestamp: new Date(Date.now() - 120000).toISOString(),
                avatar: 'SK'
              }
            ]
          }
        ]
      },
      {
        id: 'ws-2',
        name: 'Development Team',
        shortName: 'DV',
        color: '#2196F3',
        channels: [
          {
            id: 'ch-3',
            name: 'general',
            messages: [
              {
                id: 'msg-4',
                userId: 'user-5',
                username: 'Usman Ali',
                content: 'Good morning developers! Ready for today\'s sprint?',
                timestamp: new Date().toISOString(),
                avatar: 'UA'
              }
            ]
          },
          {
            id: 'ch-4',
            name: 'bug-reports',
            messages: [
              {
                id: 'msg-5',
                userId: 'user-6',
                username: 'Hassan Rizvi',
                content: 'Found a bug in the login system. Investigating...',
                timestamp: new Date(Date.now() - 900000).toISOString(),
                avatar: 'HR'
              }
            ]
          }
        ],
        members: [
          { id: 'user-5', name: 'Usman Ali', avatar: 'UA', status: 'online' },
          { id: 'user-6', name: 'Hassan Rizvi', avatar: 'HR', status: 'online' },
          { id: 'user-7', name: 'Ayesha Malik', avatar: 'AM', status: 'online' },
          { id: 'user-8', name: 'Bilal Ahmed', avatar: 'BA', status: 'away' }
        ],
        directMessages: [
          {
            id: 'dm-2',
            participants: ['user-5', 'user-6'],
            messages: [
              {
                id: 'dm-msg-3',
                userId: 'user-5',
                username: 'Usman Ali',
                content: 'Hassan, can you help me with the API integration?',
                timestamp: new Date().toISOString(),
                avatar: 'UA'
              }
            ]
          }
        ]
      }
    ]
    
    workspaces.value = defaultWorkspaces
    saveToLocalStorage()
  }

  const setCurrentWorkspace = (workspaceId) => {
    currentWorkspaceId.value = workspaceId
    currentChannelId.value = null
    currentDirectMessageId.value = null
  }

  const setCurrentChannel = (channelId) => {
    currentChannelId.value = channelId
    currentDirectMessageId.value = null
  }

  const setCurrentDirectMessage = (dmId) => {
    currentDirectMessageId.value = dmId
    currentChannelId.value = null
  }

  const addMessageToChannel = (workspaceId, channelId, message) => {
    const workspace = workspaces.value.find(w => w.id === workspaceId)
    if (workspace) {
      const channel = workspace.channels.find(c => c.id === channelId)
      if (channel) {
        const newMessage = {
          id: `msg-${Date.now()}`,
          userId: message.userId,
          username: message.username,
          content: message.content,
          timestamp: new Date().toISOString(),
          avatar: message.avatar
        }
        channel.messages.push(newMessage)
        saveToLocalStorage()
        return newMessage
      }
    }
    return null
  }

  const addDirectMessage = (workspaceId, dmId, message) => {
    const workspace = workspaces.value.find(w => w.id === workspaceId)
    if (workspace) {
      const dm = workspace.directMessages.find(d => d.id === dmId)
      if (dm) {
        const newMessage = {
          id: `dm-msg-${Date.now()}`,
          userId: message.userId,
          username: message.username,
          content: message.content,
          timestamp: new Date().toISOString(),
          avatar: message.avatar
        }
        dm.messages.push(newMessage)
        saveToLocalStorage()
        return newMessage
      }
    }
    return null
  }

  const saveToLocalStorage = () => {
    localStorage.setItem('whistle-it-workspaces', JSON.stringify(workspaces.value))
  }

  return {
    // State
    workspaces,
    currentWorkspaceId,
    currentChannelId,
    currentDirectMessageId,
    
    // Getters
    currentWorkspace,
    currentChannel,
    currentDirectMessage,
    
    // Actions
    initializeWorkspaces,
    setCurrentWorkspace,
    setCurrentChannel,
    setCurrentDirectMessage,
    addMessageToChannel,
    addDirectMessage,
    saveToLocalStorage
  }
})
