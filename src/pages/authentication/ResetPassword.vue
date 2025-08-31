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
        <h2 class="text-h5 font-weight-bold mb-1">Reset Password</h2>
        <p class="text-subtitle-2 mb-6 text-grey">
          Enter your new password and confirm it
        </p>

        <v-form ref="form" v-model="valid" lazy-validation>
          <!-- New Password -->
          <v-text-field
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            label="New Password*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            :rules="[rules.required, rules.password]"
            class="mb-3"
          />

          <!-- Confirm Password -->
          <v-text-field
            v-model="confirmPassword"
            :type="showPassword ? 'text' : 'password'"
            label="Confirm Password*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            :rules="[rules.required, rules.confirmPassword(password)]"
            class="mb-4"
          />

          <!-- Submit -->
          <v-btn
            block
            color="indigo"
            :loading="isSubmitting"
            :disabled="!valid || isSubmitting"
            @click="handleReset"
          >
            Reset Password
          </v-btn>
        </v-form>
      </div>

      <!-- Back to Login link -->
      <p class="text-subtitle-2 text-grey mt-6 text-center">
        Remembered your password?
        <a
          href="javascript:void(0)"
          @click.prevent="$router.push('/login')"
          class="text-indigo font-weight-medium"
        >
          Sign In
        </a>
      </p>
    </v-col>

    <!-- ✅ Reusable Background Component -->
    <BackgroundImage />
  </v-container>
</template>

<script>
import { rules } from "@/utils/rules";
import BackgroundImage from "@/components/BackgroundImage.vue";

export default {
  name: "ResetPassword",
  components: { BackgroundImage },
  data() {
    return {
      valid: false,
      password: "",
      confirmPassword: "",
      showPassword: false,
      isSubmitting: false,
      rules,
    };
  },
  methods: {
    async handleReset() {
      const form = this.$refs.form;
      if (!form.validate()) return;

      this.isSubmitting = true;
      try {
        // fake delay
        await new Promise((r) => setTimeout(r, 1200));
        this.$root.$snackbar.open("Password reset successful!", "success");

        // Navigate to login page after reset
        this.$router.push("/login");
      } catch (err) {
        this.$root.$snackbar.open("Something went wrong", "error");
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>
