<script setup>
const email = ref("");
const password = ref("");
const { login } = useAuth();
const error = ref(null);

const handleLogin = async () => {
  const result = await login(email.value, password.value);
  if (result.error) error.value = result.error.message;
  else await navigateTo("/dashboard");
};
</script>

<template>
  <form @submit.prevent="handleLogin">
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
    <button type="submit">Login</button>
    <p v-if="error">{{ error }}</p>
  </form>
</template>
