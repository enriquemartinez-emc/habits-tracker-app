<script setup>
const name = ref("");
const email = ref("");
const password = ref("");
const error = ref(null);
const router = useRouter();

const register = async () => {
  try {
    const { data } = await useFetch("/api/register", {
      method: "POST",
      body: { name: name.value, email: email.value, password: password.value },
    });
    if (data.value) {
      const user = useState("user");
      user.value = data.value.user;
      router.push("/dashboard");
    }
  } catch (err) {
    error.value = err?.data?.statusMessage || "Registration failed";
  }
};
</script>

<template>
  <v-container>
    <v-card title="Register">
      <v-form @submit.prevent="register">
        <v-text-field v-model="name" label="Name" required />
        <v-text-field v-model="email" label="Email" required />
        <v-text-field
          v-model="password"
          label="Password"
          type="password"
          required
        />
        <v-btn type="submit" color="primary">Register</v-btn>
        <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
      </v-form>
    </v-card>
  </v-container>
</template>
