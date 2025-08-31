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
        <h2 class="text-h5 font-weight-bold mb-1">Sign In</h2>
        <p class="text-subtitle-2 mb-6 text-grey">
          Enter your credentials to access your account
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

          <!-- Password -->
          <v-text-field
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            label="Password*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            :rules="[rules.required]"   
            class="mb-1"
          />

          <!-- Remember me + Forgot password row -->
          <div class="d-flex justify-space-between align-center mb-4">
            <v-checkbox
              v-model="rememberMe"
              label="Remember me"
              dense
              hide-details
            />
            <a
              href="javascript:void(0)"
              @click.prevent="$router.push('/forgot-password')"
              class="text-indigo text-subtitle-2 font-weight-medium"
            >
              Forgot password?
            </a>
          </div>

          <!-- Submit -->
          <v-btn
            block
            color="indigo"
            class="mt-2"
            :loading="isSubmitting"
            :disabled="!valid || isSubmitting"
            @click="handleLogin"
          >
            Sign In
          </v-btn>
        </v-form>
      </div>

      <!-- Create Account link -->
      <p class="text-subtitle-2 text-grey mt-6 text-center">
        Don’t have an account?
        <a
          href="javascript:void(0)"
          @click.prevent="$router.push('/register')"
          class="text-indigo font-weight-medium"
        >
          Create Account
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
  name: "LoginFormVuetify",
  components: { BackgroundImage },
  data() {
    return {
      valid: false,
      email: "",
      password: "",
      showPassword: false,
      rememberMe: false, // <-- added remember me
      isSubmitting: false,
      rules,
    };
  },
  methods: {
    async handleLogin() {
      const form = this.$refs.form;
      if (!form.validate()) return;

      this.isSubmitting = true;
      try {
        await new Promise((r) => setTimeout(r, 1000));

        if (this.email === "test@example.com" && this.password === "Test@123") {
          this.$root.$snackbar.open("Login successful!", "success");
            this.$router.push("/");
        } else {
          this.$root.$snackbar.open("Invalid email or password", "error");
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
