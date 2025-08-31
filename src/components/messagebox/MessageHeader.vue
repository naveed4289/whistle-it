<template>
  <div class="message-header">
    <!-- Top Row: Title + Avatars + Actions -->
    <div class="header-top">
      <div class="left-side">
        <svg class="star-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"></polygon>
        </svg>
        
        <!-- Dynamic title based on current selection -->
        <span class="channel-name">
          <span v-if="workspaceStore.currentChannel">
            # {{ workspaceStore.currentChannel.name }}
          </span>
          <span v-else-if="workspaceStore.currentDirectMessage">
            {{ getDMParticipantNames(workspaceStore.currentDirectMessage) }}
          </span>
          <span v-else>
            Select a channel or direct message
          </span>
        </span>

        <!-- Avatars close to title -->
        <div v-if="workspaceStore.currentChannel" class="member-avatars">
          <div 
            v-for="member in currentWorkspaceMembers.slice(0, 3)" 
            :key="member.id"
            class="avatar"
            :style="{ backgroundColor: getMemberColor(member.id) }"
          >
            {{ member.avatar }}
          </div>
          <div v-if="currentWorkspaceMembers.length > 3" class="add-member">
            +{{ currentWorkspaceMembers.length - 3 }}
          </div>
        </div>
      </div>

      <!-- Actions on right side -->
      <div class="header-actions">
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12,6 12,12 16,14"></polyline>
        </svg>
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"></path>
        </svg>
      </div>
    </div>

    <!-- Description under whole row -->
    <div class="channel-description">
      <span class="description-dot">•</span>
      <span v-if="workspaceStore.currentChannel">
        Channel for {{ workspaceStore.currentChannel.name }} discussions
      </span>
      <span v-else-if="workspaceStore.currentDirectMessage">
        Direct message conversation
      </span>
      <span v-else>
        Select a channel or start a conversation
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const currentWorkspaceMembers = computed(() => 
  workspaceStore.currentWorkspace?.members || []
)

const getDMParticipantNames = (dm) => {
  if (!dm.participants || dm.participants.length === 0) return 'Unknown'
  
  const memberNames = dm.participants.map(participantId => {
    const member = currentWorkspaceMembers.value.find(m => m.id === participantId)
    return member ? member.name : 'Unknown'
  })
  
  return memberNames.join(', ')
}

const getMemberColor = (memberId) => {
  const colors = ['#f97316', '#14b8a6', '#8b5cf6', '#06b6d4', '#10b981']
  const index = memberId.charCodeAt(memberId.length - 1) % colors.length
  return colors[index]
}
</script>

<style scoped>
.message-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 10px 16px; /* smaller padding for compact design */
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.left-side {
  display: flex;
  align-items: center;
  gap: 10px;
}

.star-icon {
  width: 18px;
  height: 18px;
  color: #6b7280;
}

.channel-name {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.member-avatars {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 12px; /* little spacing from channel name */
}

.avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  color: white;
}

.add-member {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: #6b7280;
  cursor: pointer;
}

.header-actions {
  display: flex;
  gap: 14px;
}

.action-icon {
  width: 18px;
  height: 18px;
  color: #6b7280;
  cursor: pointer;
}

.action-icon:hover {
  color: #374151;
}

.channel-description {
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 13px;
}

.description-dot {
  color: #d1d5db;
}
</style>
