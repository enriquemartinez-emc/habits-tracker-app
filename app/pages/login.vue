<script setup>
definePageMeta({
  layout: false, // disables default layout
});

const email = ref("");
const password = ref("");
const error = ref(null);
const router = useRouter();
const { login } = useAuth();

const handleLogin = async () => {
  const result = await login(email.value, password.value);
  if (result.error) {
    error.value = result.error.message;
  } else {
    router.push("/dashboard");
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
        <v-alert v-if="error" type="error" class="mt-4">{{ error }}</v-alert>
      </v-card-text>
    </v-card>
  </v-container>
</template>
