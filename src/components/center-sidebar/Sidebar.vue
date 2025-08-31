<template>
  <div class="sidebar">
    <!-- Activities section -->
    <div class="activities">
      <v-icon color="white" size="18" class="mr-2">mdi-bell-outline</v-icon>
      <span>Activities</span>
    </div>

    <!-- Channel List Component -->
    <channel-list />

    <!-- Direct Messages Component -->
    <direct-messages />
  </div>
</template>

<script>
import ChannelList from "@/components/channel-list/ChannelList.vue";
import DirectMessages from "@/components/direct-message/DirectMessages.vue";

export default {
  name: "Sidebar",
  components: {
    ChannelList,
    DirectMessages,
  },
};
</script>

<style scoped>
.sidebar {
  width: 240px;
  background-color: #2f2c54;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Inter", sans-serif;
}

.activities {
  display: flex;
  align-items: center;
  padding: 14px 18px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  opacity: 0.9;
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.25);
}

.activities:hover {
  background: rgba(255, 255, 255, 0.05);
  opacity: 1;
}
</style>
