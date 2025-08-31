<template>
  <v-container class="fill-height d-flex flex-column justify-center align-center">
    <v-card class="pa-6 text-center" max-width="500">
      <v-card-title class="text-h5 font-weight-bold">API Request Demo</v-card-title>

      <v-card-text>
        <p class="mb-4">Click any button below to load data. Only the <strong>latest request</strong> will complete, previous ones will be aborted.</p>
        <v-row class="d-flex justify-center" dense>
          <v-col cols="12" sm="4">
            <v-btn color="primary" block @click="fetchData('Product')">Load Product</v-btn>
          </v-col>
          <v-col cols="12" sm="4">
            <v-btn color="success" block @click="fetchData('Concept')">Load Concept</v-btn>
          </v-col>
          <v-col cols="12" sm="4">
            <v-btn color="deep-purple" block @click="fetchData('Other')">Load Other</v-btn>
          </v-col>
        </v-row>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-text>
        <v-alert type="info" border="start" variant="tonal">
          {{ current }}
        </v-alert>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      current: "No Data",
      currentController: null, 
    };
  },
  methods: {
    fetchData(type) {

      if (this.currentController) {
        this.currentController.abort();
      }


      this.currentController = new AbortController();

      fetch(
        `https://jsonplaceholder.typicode.com/todos/${
          Math.floor(Math.random() * 10) + 1
        }`,
        { signal: this.currentController.signal }
      )
        .then((res) => res.json())
        .then((data) => {
          this.current = `Loaded ${type}: ${data.title}`;
          console.log("Success:", type, data);
        })
        .catch((err) => {
          if (err.name === "AbortError") {
            console.log("Request aborted:", type);
          } else {
            console.error("Error:", err);
          }
        });
    },
  },
};
</script>
