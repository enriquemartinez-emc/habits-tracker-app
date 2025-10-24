<script setup>
definePageMeta({
  layout: false, // disables default layout
});

const { fetch } = useUserSession();

const email = ref("");
const password = ref("");
const message = ref(null);
const visible = ref(false);
const snackbar = ref(false);

const handleLogin = async () => {
  try {
    const response = await $fetch("/api/login", {
      method: "POST",
      body: { email: email.value, password: password.value },
    });

    if (!response.success) {
      throw new Error("Login failed");
    }

    await fetch();
    await navigateTo("/dashboard");
  } catch (error) {
    snackbar.value = true;
    console.log(error);
    message.value = "Login failed in catch";
  }
};
</script>

<template>
  <v-container class="d-flex justify-center align-center" style="height: 100vh">
    <v-card width="400" class="mx-auto pa-12 pb-8" elevation="8" rounded="lg">
      <v-card-title>Account</v-card-title>
      <v-form @submit.prevent="handleLogin">
        <v-text-field
          prepend-inner-icon="mdi-email-outline"
          variant="outlined"
          v-model="email"
          label="Email"
          type="email"
          color="primary"
          required
        />
        <v-text-field
          color="primary"
          :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          placeholder="Enter your password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          @click:append-inner="visible = !visible"
          v-model="password"
          label="Password"
          type="password"
          required
        />
        <v-btn type="submit" color="primary" block>Login</v-btn>
      </v-form>
      <v-card-text class="text-center">
        <a
          class="text-decoration-none"
          href="#"
          rel="noopener noreferrer"
          target="_blank"
        >
          Register now <v-icon icon="mdi-chevron-right"></v-icon>
        </a>
      </v-card-text>
    </v-card>
    <v-snackbar
      v-model="snackbar"
      class="elevation-24"
      color="deep-purple-accent-4"
    >
      {{ message }}
    </v-snackbar>
  </v-container>
</template>
