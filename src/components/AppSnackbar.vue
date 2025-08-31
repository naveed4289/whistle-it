<template>
  <v-snackbar
    v-model="show"
    :color="color"
    :timeout="timeout"
    location="top "
    variant="flat"
  >
    {{ message }}
  </v-snackbar>
</template>

<script>
export default {
  name: "AppSnackbar",
  data() {
    return {
      show: false,
      message: "",
      color: "success", 
      timeout: 3000,
    };
  },
  methods: {
    open(msg, color = "success", timeout = 3000) {
      this.message = msg;
      this.color = color;
      this.timeout = timeout;
      this.show = true;
    },
  },
};
</script>
