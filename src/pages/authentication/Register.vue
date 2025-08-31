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
        <h2 class="text-h5 font-weight-bold mb-1">Create Account</h2>
        <p class="text-subtitle-2 mb-6 text-grey">
          Fill the form below to create an account
        </p>
        <v-form ref="form" v-model="valid" lazy-validation>
          <v-text-field
            v-model="firstName"
            label="First Name*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :rules="[rules.required]"
            class="mb-3"
          />

          <v-text-field
            v-model="lastName"
            label="Last Name*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :rules="[rules.required]"
            class="mb-3"
          />

          <v-text-field
            v-model="email"
            label="Email*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :rules="[rules.required, rules.email]"
            class="mb-3"
          />

          <v-text-field
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            label="Password*"
            variant="outlined"
            density="compact"
            bg-color="transparent"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword = !showPassword"
            :rules="[rules.required, rules.password]"
            class="mb-3"
          />

          <v-checkbox
            v-model="acceptTerms"
            label="I accept the Terms of Use and Privacy Policy"
            :rules="[rules.mustAccept]"
          />

          <!-- Submit -->
          <v-btn
            block
            color="indigo"
            class="mt-4"
            :loading="isSubmitting"
            :disabled="!valid || isSubmitting"
            @click="handleRegister"
          >
            Create Account
          </v-btn>
        </v-form>
      </div>

      <!-- Already have an account -->
      <p class="text-subtitle-2 text-grey mt-6 text-center">
        Already have an account?
        <a
          href="javascript:void(0)"
          @click.prevent="$router.push('/login')"
          class="text-indigo font-weight-medium"
        >
          Sign In
        </a>
      </p>
    </v-col>

    <!-- ✅ Background Component -->
    <BackgroundImage />
  </v-container>
</template>

<script>
import { rules } from "@/utils/rules";
import BackgroundImage from "@/components/BackgroundImage.vue";

export default {
  name: "SignupFormVuetify",
  components: { BackgroundImage },
  data() {
    return {
      valid: false,
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      acceptTerms: false,
      showPassword: false,
      isSubmitting: false,
      rules,
    };
  },
  methods: {
    async handleRegister() {
      const form = this.$refs.form;
      if (!form.validate()) return;

      this.isSubmitting = true;
      try {
        await new Promise((r) => setTimeout(r, 1200));
        this.$root.$snackbar.open("Account created successfully!", "success");
      } catch (err) {
        this.$root.$snackbar.open("Something went wrong", "error");
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>
