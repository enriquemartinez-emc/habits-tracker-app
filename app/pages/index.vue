<script setup>
definePageMeta({
  middleware: ["auth"],
});

const unitIcons = {
  minutes: "mdi-timer",
  times: "mdi-repeat",
  liters: "mdi-water",
  pages: "mdi-book-open-page-variant",
  kms: "mdi-run",
  steps: "mdi-walk",
  hours: "mdi-clock-outline",
};

const { data: habits, refresh } = await useFetch("/api/habits");

async function completeHabit(id) {
  await $fetch(`/api/habits/${id}`, {
    method: "PUT",
  });
  refresh();
}
</script>

<template>
  <v-row align="start">
    <v-col v-for="habit in habits" :key="habit.id" cols="12" sm="6" md="4">
      <v-card
        @click="completeHabit(habit.id)"
        class="pa-6"
        elevation="2"
        rounded
      >
        <v-row align="center" justify="space-between">
          <v-progress-circular
            :model-value="Math.round((habit.completed / habit.goal) * 100)"
            :size="100"
            :width="10"
            color="primary"
            rotate="-90"
          >
            {{ habit.completed }} / {{ habit.goal }}
          </v-progress-circular>
          <v-icon
            :icon="unitIcons[habit.unit] || 'mdi-progress-check'"
            color="indigo-accent-2"
            size="56"
          />
        </v-row>
        <v-card-title class="text-right">{{ habit.name }}</v-card-title>
        <v-card-text class="text-right">{{ habit.description }}</v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
