<template>
  <div class="message-box">
    <MessageHeader />
    <MessageBubble />
    <MessageInput @send-message="handleSendMessage" />
  </div>
</template>

<script setup>
import MessageHeader from '@/components/messagebox/MessageHeader.vue'
import MessageBubble from '@/components/messagebox/MessageBubble.vue'
import MessageInput from '@/components/messagebox/MessageInput.vue'
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const handleSendMessage = (message) => {
  if (workspaceStore.currentChannelId) {
    // Send message to channel
    workspaceStore.addMessageToChannel(workspaceStore.currentWorkspaceId, workspaceStore.currentChannelId, {
      userId: 'current-user',
      username: 'Current User',
      content: message,
      avatar: 'CU'
    })
  } else if (workspaceStore.currentDirectMessageId) {
    // Send direct message
    workspaceStore.addDirectMessage(workspaceStore.currentWorkspaceId, workspaceStore.currentDirectMessageId, {
      userId: 'current-user',
      username: 'Current User',
      content: message,
      avatar: 'CU'
    })
  }
  
  console.log('New message sent:', message)
}
</script>

<style scoped>
.message-box {
  flex: 1;
  background-color: white;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>
