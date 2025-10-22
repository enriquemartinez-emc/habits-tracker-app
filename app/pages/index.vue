<script setup>
const user = useState("user");

onMounted(() => {
  if (user.value) {
    navigateTo("/dashboard");
  } else {
    navigateTo("/login");
  }
});
</script>

<template>
  <v-container class="text-center">
    <v-progress-circular indeterminate color="primary" />
    <p>Initializing app…</p>
  </v-container>
</template>
