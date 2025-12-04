<script setup>
definePageMeta({ middleware: ["auth"] });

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
  }, 3000);
}

async function completeHabit(id) {
  await $fetch(`/api/habits/${id}`, { method: "PUT" });
  refresh();
}

async function deleteHabit(id) {
  await $fetch(`/api/habits/${id}`, { method: "DELETE" });
  refresh();
}

function shareHabit(habit) {
  const message = `💪 Progress on "${habit.name}": ${habit.completed}/${habit.goal} ${habit.unit}`;
  if (navigator.share) {
    navigator.share({
      title: "My Habit Progress",
      text: message,
      url: window.location.href,
    });
  } else {
    alert("Sharing not supported on this browser");
  }
}
</script>

<template>
  <v-row align="start">
    <v-col v-for="habit in habits" :key="habit.id" cols="12" sm="6" md="4">
      <v-card
        class="pa-4"
        elevation="3"
        rounded="lg"
        :color="habit.completed >= habit.goal ? 'success' : 'red'"
      >
        <v-row align="center" justify="space-between">
          <v-progress-circular
            :model-value="Math.round((habit.completed / habit.goal) * 100)"
            :size="90"
            :width="8"
            rotate="-90"
            color="primary"
          >
            {{ Math.round((habit.completed / habit.goal) * 100) }}%
          </v-progress-circular>

          <v-icon
            :icon="unitIcons[habit.unit] || 'mdi-progress-check'"
            color="indigo-accent-2"
            size="48"
          />
        </v-row>

        <v-card-title class="d-flex justify-space-between align-center">
          <span>{{ habit.name }}</span>
          <v-chip
            v-if="habit.is_default"
            color="primary"
            size="small"
            variant="outlined"
          >
            Preconfigured
          </v-chip>
        </v-card-title>

        <v-card-text>{{ habit.description }}</v-card-text>

        <v-card-actions class="d-flex justify-end">
          <v-spacer></v-spacer>
          <v-btn
            icon="mdi-plus"
            color="medium-emphasis"
            @click.stop="completeHabit(habit.id)"
            size="small"
            rounded
          />
          <v-btn
            icon="mdi-delete"
            color="medium-emphasis"
            @click.stop="deleteHabit(habit.id)"
            size="small"
            rounded
          />
          <v-btn
            icon="mdi-share-variant"
            color="medium-emphasis"
            @click.stop="shareHabit(habit)"
            size="small"
            rounded
          />
        </v-card-actions>
      </v-card>
    </v-col>

    <!-- Fun facts snackbar -->
    <v-snackbar v-model="showSnackbars" :color="currentFact.color" timeout="-1">
      {{ currentFact.text }}
    </v-snackbar>
  </v-row>
</template>
