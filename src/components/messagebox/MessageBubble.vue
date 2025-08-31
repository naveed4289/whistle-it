<template>
  <div class="message-container">
    <!-- Welcome Message -->
    <div v-if="!workspaceStore.currentChannel && !workspaceStore.currentDirectMessage" class="welcome-message">
      <div class="welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <div class="welcome-content">
        <h3>Welcome to {{ workspaceStore.currentWorkspace?.name || 'your workspace' }}</h3>
        <p>Select a channel or start a direct message conversation to begin chatting.</p>
      </div>
    </div>

    <!-- Channel Welcome -->
    <div v-else-if="workspaceStore.currentChannel" class="welcome-message">
      <div class="welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <div class="welcome-content">
        <h3>Welcome to #{{ workspaceStore.currentChannel.name }}</h3>
        <p>This is the beginning of the <span class="channel-link">#{{ workspaceStore.currentChannel.name }}</span> channel.</p>
      </div>
    </div>

    <!-- Direct Message Welcome -->
    <div v-else-if="workspaceStore.currentDirectMessage" class="welcome-message">
      <div class="welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <div class="welcome-content">
        <h3>Direct Message with {{ getDMParticipantNames(workspaceStore.currentDirectMessage) }}</h3>
        <p>This is a private conversation between you and the selected members.</p>
      </div>
    </div>

    <!-- Date -->
    <div v-if="currentMessages.length > 0" class="date-separator">
      <span>{{ getCurrentDate() }}</span>
    </div>

    <!-- Messages -->
    <div v-for="message in currentMessages" :key="message.id" class="message">
      <div class="message-avatar" :style="{ backgroundColor: getMemberColor(message.userId) }">
        {{ message.avatar }}
      </div>
      <div class="message-content">
        <div class="message-header">
          <span class="message-author">{{ message.username }}</span>
          <span class="message-time">{{ formatTime(message.timestamp) }}</span>
        </div>
        <div class="message-text">{{ message.content }}</div>
        <div class="message-checkmark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20,6 9,17 4,12"></polyline>
          </svg>
        </div>
      </div>
    </div>

    <!-- No Messages -->
    <div v-if="currentMessages.length === 0 && (workspaceStore.currentChannel || workspaceStore.currentDirectMessage)" class="no-messages">
      <div class="no-messages-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <p>No messages yet. Start the conversation!</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const currentMessages = computed(() => {
  if (workspaceStore.currentChannel) {
    return workspaceStore.currentChannel.messages || []
  } else if (workspaceStore.currentDirectMessage) {
    return workspaceStore.currentDirectMessage.messages || []
  }
  return []
})

const getDMParticipantNames = (dm) => {
  if (!dm.participants || dm.participants.length === 0) return 'Unknown'
  
  const memberNames = dm.participants.map(participantId => {
    const member = workspaceStore.currentWorkspace?.members.find(m => m.id === participantId)
    return member ? member.name : 'Unknown'
  })
  
  return memberNames.join(', ')
}

const getMemberColor = (memberId) => {
  const colors = ['#f97316', '#14b8a6', '#8b5cf6', '#06b6d4', '#10b981', '#ef4444', '#f59e0b']
  const index = memberId.charCodeAt(memberId.length - 1) % colors.length
  return colors[index]
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = (now - date) / (1000 * 60 * 60)
  
  if (diffInHours < 24) {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  } else if (diffInHours < 48) {
    return 'Yesterday'
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }
}

const getCurrentDate = () => {
  return new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}
</script>

<style scoped>
.message-container {
  flex: 1;
  overflow-y: auto;
  padding: 14px; /* thoda bara */
  background: white;
  font-size: 14px; /* base font thoda bara */
}

.welcome-message {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  padding: 12px;
  background: #f9fafb;
  border-radius: 6px;
}

.welcome-icon {
  width: 36px;
  height: 36px;
  background: #e5e7eb;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.welcome-icon svg {
  width: 18px;
  height: 18px;
  color: #6b7280;
}

.welcome-content h3 {
  margin: 0 0 6px 0;
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}

.welcome-content p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.channel-link {
  color: #3b82f6;
}

/* --- DATE SEPARATOR --- */
.date-separator {
  text-align: center;
  margin: 20px 0;
  position: relative;
}

.date-separator::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e5e7eb;
  z-index: 0; /* line piche chali jaye */
}

.date-separator span {
  position: relative;
  z-index: 1; /* text line ke uper */
  background: white;
  padding: 0 10px;
  color: #6b7280;
  font-size: 12px;
  font-weight: 500;
}

.message {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
  position: relative;
}

.message-avatar {
  width: 36px;   /* avatar thoda bara */
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px; /* initials thoda bara */
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.message-content {
  flex: 1;
  position: relative;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.message-author {
  font-weight: 600;
  color: #111827;
  font-size: 14px; /* author thoda bara */
}

.message-time {
  color: #6b7280;
  font-size: 12px; /* time bhi thoda bara */
}

.message-text {
  color: #374151;
  font-size: 14px; /* msg text bara */
  line-height: 1.5;
}

.message-checkmark {
  position: absolute;
  right: 0;
  top: 0;
  color: #10b981;
}

.message-checkmark svg {
  width: 15px;
  height: 15px;
}

.no-messages {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: #6b7280;
  text-align: center;
}

.no-messages-icon {
  width: 48px;
  height: 48px;
  background: #f3f4f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.no-messages-icon svg {
  width: 24px;
  height: 24px;
  color: #9ca3af;
}

.no-messages p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}
</style>
