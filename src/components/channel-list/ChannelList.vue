<template>
  <div class="channel-list px-3 py-2">
    <!-- Header -->
    <div class="header flex items-center justify-between mb-2 w-full">
      <!-- Left Side: Heading + Toggle -->
      <div class="flex items-center gap-1 cursor-pointer" @click="toggleChannels">
        <v-icon size="20" color="white">
          {{ expanded ? "mdi-chevron-down" : "mdi-chevron-right" }}
        </v-icon>
        <span class="text-white font-semibold text-sm">Channels</span>
      </div>

      <!-- Right Side: Plus Icon -->
      <v-icon size="20" color="white" class="cursor-pointer hover:bg-[#3a3668] rounded p-1">
        mdi-plus
      </v-icon>
    </div>

    <!-- Channel Items -->
    <transition name="fade">
      <div v-if="expanded">
        <div
          v-for="channel in currentWorkspaceChannels"
          :key="channel.id"
          :class="['channel-item', { active: workspaceStore.currentChannelId === channel.id }]"
          @click="selectChannel(channel.id)"
        >
          <v-icon size="16" color="white">mdi-pound</v-icon>
          <span class="ml-2 text-sm">{{ channel.name }}</span>
          <span class="ml-auto text-xs text-gray-400">
            {{ channel.messages?.length || 0 }}
          </span>
        </div>

        <div class="more text-xs mt-2 cursor-pointer">
          More channels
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

const currentWorkspaceChannels = computed(() => 
  workspaceStore.currentWorkspace?.channels || []
)

const toggleChannels = () => {
  expanded.value = !expanded.value
}

const selectChannel = (channelId) => {
  workspaceStore.setCurrentChannel(channelId)
}
</script>

<style scoped>
.channel-list {
  color: white;
  font-size: 13px;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between; /* Heading left, icon right */
  width: 100%;
  font-size: 13px;
}
.channel-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  border-radius: 4px;
  color: #bbb;
  cursor: pointer;
  transition: background 0.2s ease;
}
.channel-item.active {
  background-color: #46427a;
  color: #fff;
  border-left: 3px solid #6c63ff;
}
.channel-item:hover {
  background-color: #3a3668;
}
.more {
  color: #aaa;
  padding: 4px 8px;
  font-size: 12px;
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
