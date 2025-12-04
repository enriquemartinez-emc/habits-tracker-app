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
const funFacts = ref([]);
const showSnackbars = ref(false);
const currentFact = ref({});
let index = 0;

onNuxtReady(() => {
  if (!localStorage.getItem("funFactsShown")) {
    funFacts.value = habits.value.map((habit) => {
      const fact = useFunFact(habit);
      return {
        text: `💡 ${habit.name}: ${fact}`,
        color: habit.completed === habit.goal ? "green" : "primary",
      };
    });

    if (funFacts.value.length) {
      showSnackbars.value = true;
      currentFact.value = funFacts.value[0];
      cycleFacts();
    }

    localStorage.setItem("funFactsShown", "true");
  }
});

function cycleFacts() {
  setTimeout(() => {
    index++;
    if (index < funFacts.value.length) {
      currentFact.value = funFacts.value[index];
      cycleFacts();
    } else {
      showSnackbars.value = false;
    }
  }, 4000); // 4s per fact
}

async function completeHabit(habit) {
  if (habit.completed < habit.goal) {
    await $fetch(`/api/habits/${habit.id}`, {
      method: "PUT",
    });
    refresh();
  }
}
</script>

<template>
  <v-row align="start">
    <v-col v-for="habit in habits" :key="habit.id" cols="12" sm="6" md="4">
      <v-card
        @click="completeHabit(habit)"
        class="pa-6"
        :color="habit.completed === habit.goal ? 'green' : 'red'"
        elevation="2"
        rounded
      >
        <v-row align="center" justify="space-between">
          <v-progress-circular
            :model-value="Math.round((habit.completed / habit.goal) * 100)"
            :size="100"
            :width="10"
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
        <v-btn
          color="primary"
          variant="plain"
          icon="mdi-share-variant"
          @click="shareHabit(habit)"
          rounded
        />
      </v-card>

      <v-snackbar
        v-model="showSnackbars"
        :color="currentFact.color"
        timeout="-1"
      >
        {{ currentFact.text }}
      </v-snackbar>
    </v-col>
  </v-row>
</template>
