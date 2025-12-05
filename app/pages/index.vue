<script setup>
definePageMeta({ middleware: ["auth"] });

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
  }, 4000);
}

async function completeHabit(id) {
  await $fetch(`/api/habits/${id}`, { method: "PUT" });
  await refresh();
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
  <v-container>
    <v-row dense align="stretch">
      <v-col
        v-for="habit in habits"
        :key="habit.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card elevation="4" rounded="xl" class="d-flex flex-column h-100">
          <!-- Title -->
          <v-card-title class="text-center text-h6 font-weight-bold">
            {{ habit.name }}
          </v-card-title>

          <!-- Chips -->
          <div class="d-flex justify-center flex-wrap gap-2 mb-2">
            <v-chip color="primary" variant="tonal" pill>
              {{ habit.frequency }}
            </v-chip>
            <v-chip color="primary" variant="tonal" pill>
              {{ habit.goal }} {{ habit.unit }}
            </v-chip>
          </div>

          <!-- Progress -->
          <div class="d-flex justify-center my-4">
            <v-progress-circular
              :model-value="Math.round((habit.completed / habit.goal) * 100)"
              :size="100"
              :width="12"
              :color="habit.completed >= habit.goal ? 'success' : 'error'"
            >
              <span class="text-body-1 font-weight-medium">
                {{ habit.completed }}/{{ habit.goal }}
              </span>
            </v-progress-circular>
          </div>

          <!-- Description -->
          <v-card-text class="text-center text-body-2 mb-4">
            {{ habit.description }}
          </v-card-text>

          <!-- Actions with tooltips -->
          <v-card-actions class="d-flex justify-center mt-auto">
            <v-tooltip text="Complete" v-if="habit.completed < habit.goal">
              <template #activator="{ props }">
                <v-btn
                  icon="mdi-plus"
                  :color="habit.completed >= habit.goal ? 'success' : 'error'"
                  v-bind="props"
                  variant="tonal"
                  @click.stop="completeHabit(habit.id)"
                />
              </template>
            </v-tooltip>
            <v-tooltip text="Delete">
              <template #activator="{ props }">
                <v-btn
                  icon="mdi-delete"
                  color="error"
                  v-bind="props"
                  variant="tonal"
                  @click.stop="deleteHabit(habit.id)"
                />
              </template>
            </v-tooltip>
            <v-tooltip text="Share">
              <template #activator="{ props }">
                <v-btn
                  icon="mdi-share-variant"
                  color="primary"
                  v-bind="props"
                  variant="tonal"
                  @click.stop="shareHabit(habit)"
                />
              </template>
            </v-tooltip>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    <v-snackbar
      location="right top"
      v-model="showSnackbars"
      :color="currentFact.color"
      timeout="-1"
    >
      {{ currentFact.text }}
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.habit-complete {
  border-color: #4caf50;
}
.habit-incomplete {
  border-color: #f44336;
}
</style>
