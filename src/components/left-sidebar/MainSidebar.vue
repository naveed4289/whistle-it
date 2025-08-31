<template>
  <v-navigation-drawer
    permanent
    width="70"
    class="main-sidebar"
    color="#423d68"
  >
    <div class="d-flex flex-column fill-height">
      <!-- Workspace section -->
      <div class="workspace-section pa-2">
        <div class="text-white text-caption font-weight-medium mb-2 text-center">
          Workspaces
        </div>
        
        <!-- Workspace switcher -->
        <v-menu offset-x location="right" :close-on-content-click="false">
          <template v-slot:activator="{ props }">
            <v-btn
              v-bind="props"
              class="workspace-btn"
              size="42"
              variant="flat"
              :color="workspaceStore.currentWorkspace?.color || '#4CAF50'"
            >
              <span class="text-white font-weight-bold text-body-2">
                {{ workspaceStore.currentWorkspace?.shortName || 'WS' }}
              </span>
            </v-btn>
          </template>
          
          <v-card min-width="250" class="workspace-menu">
            <v-list>
              <v-list-subheader class="text-caption font-weight-bold">
                Switch Workspace
              </v-list-subheader>
              
              <v-list-item
                v-for="workspace in workspaceStore.workspaces"
                :key="workspace.id"
                @click="switchWorkspace(workspace.id)"
                :class="{ 'active-workspace': workspaceStore.currentWorkspaceId === workspace.id }"
                class="workspace-item"
              >
                <template v-slot:prepend>
                  <v-avatar
                    :color="workspace.color"
                    size="32"
                    class="workspace-avatar"
                  >
                    <span class="text-white font-weight-bold text-caption">
                      {{ workspace.shortName }}
                    </span>
                  </v-avatar>
                </template>
                
                <v-list-item-title class="text-body-2 font-weight-medium">
                  {{ workspace.name }}
                </v-list-item-title>
                
                <template v-slot:append>
                  <v-icon
                    v-if="workspaceStore.currentWorkspaceId === workspace.id"
                    color="primary"
                    size="16"
                  >
                    mdi-check
                  </v-icon>
                </template>
              </v-list-item>
            </v-list>
          </v-card>
        </v-menu>
      </div>

      <!-- Center Divider -->
      <div class="divider my-2"></div>

      <!-- Teams section -->
      <div class="teams-section pa-2">
        <div class="text-white text-caption font-weight-medium mb-2 text-center">
          Teams
        </div>
        <v-btn
          class="team-btn"
          size="42"
          variant="flat"
          color="#2196F3"
        >
          <span class="text-white font-weight-bold text-body-2">GT</span>
        </v-btn>
      </div>

      <!-- Spacer -->
      <v-spacer></v-spacer>

      <!-- Divider above profile -->
      <div class="divider mb-2"></div>

      <!-- Profile section -->
      <div class="profile-section pa-2">
        <v-menu offset-x location="top">
          <template v-slot:activator="{ props }">
            <div class="position-relative mb-2">
              <v-btn
                v-bind="props"
                class="profile-btn"
                size="42"
                variant="flat"
                color="#FF9800"
              >
                <span class="text-white font-weight-bold text-body-2">AH</span>
              </v-btn>
              <div class="status-indicator"></div>
            </div>
          </template>
          <v-list>
            <v-list-item @click="openAccountSettings">
              <template v-slot:prepend>
                <v-icon>mdi-account-cog</v-icon>
              </template>
              <v-list-item-title>Account Settings</v-list-item-title>
            </v-list-item>
            <v-list-item @click="logout">
              <template v-slot:prepend>
                <v-icon>mdi-logout</v-icon>
              </template>
              <v-list-item-title>Logout</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>

        <v-btn
          class="help-btn"
          size="28"
          variant="text"
          color="white"
        >
          <v-icon size="16">mdi-help-circle-outline</v-icon>
        </v-btn>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
import { useWorkspaceStore } from '@/stores/workspace'

const workspaceStore = useWorkspaceStore()

const switchWorkspace = (workspaceId) => {
  workspaceStore.setCurrentWorkspace(workspaceId)
}

const openAccountSettings = () => {
  console.log('Opening account settings')
}

const logout = () => {
  console.log('Logging out')
}
</script>

<style scoped>
.main-sidebar {
  background-color: #423d68 !important;
}

/* Smaller button styling */
.workspace-btn,
.team-btn,
.profile-btn {
  width: 35px !important;
  height: 40px !important;
  border-radius: 5px !important;
  min-width: 42px !important;
}

.help-btn {
  width: 28px !important;
  height: 28px !important;
  min-width: 28px !important;
  opacity: 0.7;
}
.help-btn:hover {
  opacity: 1;
}

.position-relative {
  position: relative;
}

.status-indicator {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 10px;
  height: 10px;
  background-color: #4CAF50;
  border-radius: 50%;
  border: 2px solid #423d68;
}

/* Divider styling */
.divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  margin: 0 auto;
  width: 60%;
}

.workspace-section,
.teams-section,
.profile-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Text refinements */
.text-caption {
  font-size: 10px !important;
  line-height: 1.2;
  letter-spacing: 0.4px;
}
.text-body-2 {
  font-size: 12px !important;
  font-weight: 600 !important;
}

/* Workspace menu styling */
.workspace-menu {
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.workspace-item {
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.workspace-item:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.active-workspace {
  background-color: rgba(33, 150, 243, 0.1);
}

.workspace-avatar {
  border: 2px solid transparent;
}

.active-workspace .workspace-avatar {
  border-color: #2196F3;
}
</style>
