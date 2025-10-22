<script setup>
definePageMeta({
  layout: false, // disables default layout
});

const email = ref("");
const password = ref("");
const message = ref(null);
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
    <v-card width="400" elevation="4">
      <v-card-title class="text-h5">Login</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="handleLogin">
          <v-text-field v-model="email" label="Email" type="email" required />
          <v-text-field
            v-model="password"
            label="Password"
            type="password"
            required
          />
          <v-btn type="submit" color="primary" block>Login</v-btn>
        </v-form>
        <v-snackbar
          v-model="snackbar"
          class="elevation-24"
          color="deep-purple-accent-4"
        >
          {{ message }}
        </v-snackbar>
      </v-card-text>
    </v-card>
  </v-container>
</template>
