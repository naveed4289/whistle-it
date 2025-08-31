<template>
  <v-container fluid class="d-flex min-h-screen pa-0">
    <!-- Left Form Section -->
    <v-col cols="12" md="5" class="d-flex flex-column justify-center px-8 py-10">
      <!-- Logo -->
      <div class="d-flex align-center mb-6">
        <v-avatar color="indigo">
          <span class="white--text text-h6 font-weight-bold">W</span>
        </v-avatar>
        <h1 class="ml-3 text-h5 font-weight-bold text-indigo">Whistle It.</h1>
      </div>

      <!-- Form Box -->
      <div
        class="pa-6"
        style="width: 100%; max-width: 450px; margin: auto; box-sizing: border-box;"
      >
        <h2 class="text-h5 font-weight-bold mb-1">Forgot Password</h2>
        <p class="text-subtitle-2 mb-6 text-grey">
          Enter your email address and we’ll send you a reset link
        </p>

        <v-form ref="form" v-model="valid" lazy-validation>
          <!-- Email -->
          <v-text-field
            v-model="email"
            label="Email*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :rules="[rules.required, rules.email]"
            class="mb-3"
          />

          <!-- Submit -->
          <v-btn
            block
            color="indigo"
            class="mt-4"
            :loading="isSubmitting"
            :disabled="!valid || isSubmitting"
            @click="handleForgot"
          >
            Send Reset Link
          </v-btn>
        </v-form>
      </div>

      <!-- Back to login link -->
      <p class="text-subtitle-2 text-grey mt-6 text-center">
        Remember your password?
        <a
          href="javascript:void(0)"
          @click.prevent="$router.push('/login')"
          class="text-indigo font-weight-medium"
        >
          Sign In
        </a>
      </p>
    </v-col>


    <BackgroundImage />
  </v-container>
</template>

<script>
import { rules } from "@/utils/rules";
import BackgroundImage from "@/components/BackgroundImage.vue";

export default {
  name: "ForgotFormVuetify",
  components: { BackgroundImage },
  data() {
    return {
      valid: false,
      email: "",
      isSubmitting: false,
      rules,
    };
  },
  methods: {
    async handleForgot() {
      const form = this.$refs.form;
      if (!form.validate()) return;

      this.isSubmitting = true;
      try {
        await new Promise((r) => setTimeout(r, 1000));

        // Example only (replace with real API call)
        if (this.email === "test@example.com") {
          this.$root.$snackbar.open("Reset link sent to your email!", "success");
        } else {
          this.$root.$snackbar.open("Email not found", "error");
        }
      } catch (err) {
        this.$root.$snackbar.open("Something went wrong", "error");
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>
