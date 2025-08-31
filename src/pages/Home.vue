<template>
  <div class="home-container">
    <!-- Left Main Sidebar -->
    <MainSidebar />

    <!-- Center Sidebar -->
    <Sidebar />

    <!-- Message Box -->
    <MessageBox />
  </div>
</template>

<script>
import MainSidebar from "@/components/left-sidebar/MainSidebar.vue";
import Sidebar from "@/components/center-sidebar/Sidebar.vue";
import MessageBox from "@/components/messagebox/MessageBox.vue";

export default {
  name: "Home",
  components: {
    MainSidebar,
    Sidebar,
    MessageBox,
  },
};
</script>

<style scoped>
.home-container {
  display: flex;
  height: 100vh;
  width: 100%;
}
</style>
