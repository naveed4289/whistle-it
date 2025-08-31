<template>
  <AppLayout />
  <AppSnackbar ref="snackbar" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppLayout from "@/layouts/AppLayout.vue"
import AppSnackbar from "@/components/AppSnackbar.vue"
import { useWorkspaceStore } from '@/stores/workspace'

const snackbar = ref(null)
const workspaceStore = useWorkspaceStore()

onMounted(() => {
  // Initialize workspace store
  workspaceStore.initializeWorkspaces()
  
  // Set up global snackbar reference
  if (window) {
    window.$snackbar = snackbar.value
  }
})
</script>
