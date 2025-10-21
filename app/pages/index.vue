<script setup>
const router = useRouter();
const user = useState("user");

onMounted(async () => {
  try {
    const { data, error } = await useFetch("/api/init");
    if (data.value?.success) {
      if (user.value) {
        router.push("/dashboard");
      } else {
        router.push("/login");
      }
    } else {
      console.error("Database init failed:", error);
    }
  } catch (err) {
    console.error("Error initializing DB:", err);
  }
});
</script>

<template>
  <v-container class="text-center">
    <v-progress-circular indeterminate color="primary" />
    <p>Initializing app…</p>
  </v-container>
</template>
