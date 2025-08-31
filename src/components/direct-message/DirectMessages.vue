<template>
  <div class="dm-list px-3 py-2">
    <!-- Header Row -->
    <div class="header">
      <!-- Left: Dropdown + Heading -->
      <div class="left" @click="toggleDMs">
        <v-icon size="18" color="white">
          {{ expanded ? "mdi-chevron-down" : "mdi-chevron-right" }}
        </v-icon>
        <span class="title">Direct Messages</span>
      </div>

      <!-- Right: Plus Icon -->
      <v-icon
        size="20"
        color="white"
        class="plus-icon"
      >
        mdi-plus
      </v-icon>
    </div>

    <!-- DM Items -->
    <transition name="fade">
      <div v-if="expanded">
        <!-- Existing DMs -->
        <div
          v-for="dm in currentWorkspaceDMs"
          :key="dm.id"
          :class="['dm-item', { active: workspaceStore.currentDirectMessageId === dm.id }]"
          @click="selectDirectMessage(dm.id)"
        >
          <v-icon size="16" color="white">mdi-message-text</v-icon>
          <span class="ml-2 text-sm">{{ getDMParticipantNames(dm) }}</span>
          <span class="ml-auto text-xs text-gray-400">
            {{ dm.messages?.length || 0 }}
          </span>
        </div>

        <!-- Divider -->
        <div v-if="currentWorkspaceDMs.length > 0" class="divider my-2"></div>

        <!-- Workspace Members -->
        <div class="members-header text-xs text-gray-400 mb-2 px-2">
          Workspace Members
        </div>
        
        <div
          v-for="member in currentWorkspaceMembers"
          :key="member.id"
          :class="['dm-item member-item', { active: false }]"
          @click="startDirectMessage(member.id)"
        >
          <div class="member-avatar">
            <v-avatar size="20" :color="getStatusColor(member.status)">
              <span class="text-white text-xs font-weight-bold">
                {{ member.avatar }}
              </span>
            </v-avatar>
            <div class="status-dot" :class="member.status"></div>
          </div>
          <span class="ml-2 text-sm">{{ member.name }}</span>
          <span class="ml-auto text-xs text-gray-400">
            {{ member.status }}
          </span>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const expanded = ref(true)

const currentWorkspaceDMs = computed(() => 
  workspaceStore.currentWorkspace?.directMessages || []
)

const currentWorkspaceMembers = computed(() => 
  workspaceStore.currentWorkspace?.members || []
)

const toggleDMs = () => {
  expanded.value = !expanded.value
}

const selectDirectMessage = (dmId) => {
  workspaceStore.setCurrentDirectMessage(dmId)
}

const startDirectMessage = (memberId) => {
  // Find existing DM or create new one
  const existingDM = currentWorkspaceDMs.value.find(dm => 
    dm.participants.includes(memberId)
  )
  
  if (existingDM) {
    selectDirectMessage(existingDM.id)
  } else {
    // Create new DM (in a real app, this would be handled by the backend)
    console.log('Starting new DM with member:', memberId)
  }
}

const getDMParticipantNames = (dm) => {
  if (!dm.participants || dm.participants.length === 0) return 'Unknown'
  
  const memberNames = dm.participants.map(participantId => {
    const member = currentWorkspaceMembers.value.find(m => m.id === participantId)
    return member ? member.name : 'Unknown'
  })
  
  return memberNames.join(', ')
}

const getStatusColor = (status) => {
  switch (status) {
    case 'online': return '#4CAF50'
    case 'away': return '#FF9800'
    case 'offline': return '#9E9E9E'
    default: return '#9E9E9E'
  }
}
</script>

<style scoped>
.dm-list {
  color: white;
  font-size: 13px;
}

/* ✅ Header row fix */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  font-size: 13px;
  margin-bottom: 8px;
}

.left {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.title {
  color: white;
  font-weight: 600;
  font-size: 13px;
}

.plus-icon {
  cursor: pointer;
  border-radius: 4px;
  padding: 2px;
}
.plus-icon:hover {
  background-color: #3a3668;
}

/* ✅ Vuetify icon inline fix */
.v-icon {
  display: inline-flex !important;
  align-items: center;
}

.dm-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  border-radius: 4px;
  color: #bbb;
  cursor: pointer;
  transition: background 0.2s ease;
}

.dm-item.active {
  background-color: #46427a;
  color: #fff;
  border-left: 3px solid #6c63ff;
}

.dm-item:hover {
  background-color: #3a3668;
}

.member-item {
  padding: 8px;
}

.member-avatar {
  position: relative;
  display: flex;
  align-items: center;
}

.status-dot {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 2px solid #2f2c54;
}

.status-dot.online {
  background-color: #4CAF50;
}

.status-dot.away {
  background-color: #FF9800;
}

.status-dot.offline {
  background-color: #9E9E9E;
}

.divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0 auto;
  width: 90%;
}

.members-header {
  color: #aaa;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
