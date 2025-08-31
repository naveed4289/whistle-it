<template>
  <div class="message-input-container">
    <div class="input-wrapper">
      <input 
        type="text" 
        :placeholder="inputPlaceholder" 
        class="message-input"
        v-model="messageText"
        @keypress.enter="sendMessage"
        :disabled="!canSendMessage"
      />
      <div class="input-actions">
        <!-- Star (Favorite) -->
        <v-icon size="20" color="gray">mdi-star-outline</v-icon>

        <!-- Send -->
        <v-icon 
          size="20" 
          :color="canSendMessage ? '#3b82f6' : '#d1d5db'" 
          class="cursor-pointer" 
          @click="sendMessage"
        >
          mdi-send
        </v-icon>
      </div>
    </div>
    
    <div class="formatting-toolbar">
      <div class="toolbar-left">
        <v-icon class="format-btn">mdi-format-bold</v-icon>
        <v-icon class="format-btn">mdi-format-italic</v-icon>
        <v-icon class="format-btn">mdi-format-underline</v-icon>
        <v-icon class="format-btn">mdi-format-strikethrough</v-icon>
        <v-icon class="format-btn">mdi-code-tags</v-icon>
        <v-icon class="format-btn">mdi-format-list-bulleted</v-icon>
        <v-icon class="format-btn">mdi-format-list-numbered</v-icon>
        <v-icon class="format-btn">mdi-chart-bar</v-icon>
        <v-icon class="format-btn">mdi-email-outline</v-icon>
      </div>
      
      <div class="toolbar-right">
        <v-icon class="format-btn">mdi-emoticon-happy-outline</v-icon>
        <v-icon class="format-btn">mdi-paperclip</v-icon>
        <v-icon class="format-btn">mdi-video</v-icon>
        <v-icon class="format-btn">mdi-microphone</v-icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const messageText = ref('')

const canSendMessage = computed(() => 
  workspaceStore.currentChannel || workspaceStore.currentDirectMessage
)

const inputPlaceholder = computed(() => {
  if (workspaceStore.currentChannel) {
    return `Message #${workspaceStore.currentChannel.name}`
  } else if (workspaceStore.currentDirectMessage) {
    return 'Type your message...'
  }
  return 'Select a channel or direct message to start chatting'
})

const sendMessage = () => {
  if (messageText.value.trim() && canSendMessage.value) {
    emit('send-message', messageText.value.trim())
    messageText.value = ''
  }
}

const emit = defineEmits(['send-message'])
</script>

<style scoped>
.message-input-container {
  background: white;
  border-top: 1px solid #e5e7eb;
  padding: 16px 20px;
}

.input-wrapper {
  position: relative;
  margin-bottom: 12px;
}

.message-input {
  width: 100%;
  padding: 12px 50px 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: #f9fafb;
  transition: all 0.2s ease;
}

.message-input:focus {
  border-color: #3b82f6;
  background: white;
}

.message-input:disabled {
  background: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}

.input-actions {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  gap: 8px;
}

.formatting-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toolbar-left,
.toolbar-right {
  display: flex;
  gap: 8px;
}

.format-btn {
  cursor: pointer;
  color: #6b7280;
  font-size: 18px;
}

.format-btn:hover {
  color: #374151;
}
</style>
