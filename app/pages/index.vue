<script setup>
definePageMeta({ middleware: ["auth"] });

const habitImages = {
  kms: "/images/habits/run.jpg",
  steps: "/images/habits/walk.jpg",
  pages: "/images/habits/book.jpg",
  minutes: "/images/habits/meditation.jpg",
  liters: "/images/habits/water.jpg",
  hours: "/images/habits/clock.jpg",
  times: "/images/habits/repeat.jpg",
  default: "/images/habits/default.jpg",
};

const { data: habits, refresh } = await useFetch("/api/habits");

async function completeHabit(id) {
  const habit = habits.value.find((h) => h.id === id);
  const wasIncomplete = habit.completed < habit.goal;

  await $fetch(`/api/habits/${id}`, { method: "PUT" });
  await refresh();

  // After refresh, mark as just completed if it crossed the goal
  const updatedHabit = habits.value.find((h) => h.id === id);
  if (wasIncomplete && updatedHabit.completed >= updatedHabit.goal) {
    updatedHabit.justCompleted = true;
    setTimeout(() => {
      updatedHabit.justCompleted = false;
    }, 2000); // pulse lasts 2s
  }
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
        <v-card
          elevation="0"
          rounded="xl"
          class="d-flex flex-column h-100 habit-card pa-6"
          :class="[
            habit.completed >= habit.goal
              ? 'habit-complete'
              : 'habit-incomplete',
            habit.justCompleted ? 'just-completed' : '',
          ]"
        >
          <!-- Hero image with overlay content -->
          <v-img
            :src="habitImages[habit.unit] || habitImages.default"
            height="240"
            cover
            gradient="to bottom, rgba(0,0,0,.2), rgba(0,0,0,.7)"
            class="habit-image"
          >
            <v-card-title class="text-white text-h6 font-weight-bold">
              {{ habit.name }}
            </v-card-title>

            <div class="d-flex flex-wrap gap-2 pa-2">
              <v-chip color="white" text-color="black" pill>{{
                habit.frequency
              }}</v-chip>
              <v-chip color="white" text-color="black" pill
                >{{ habit.goal }} {{ habit.unit }}</v-chip
              >
              <v-chip
                v-if="habit.is_default"
                color="white"
                text-color="black"
                pill
              >
                Preconfigured
              </v-chip>
            </div>

            <div class="d-flex justify-center align-center fill-height">
              <v-progress-circular
                :model-value="Math.round((habit.completed / habit.goal) * 100)"
                :size="100"
                :width="12"
                :color="habit.completed >= habit.goal ? 'success' : 'error'"
                class="glass-ring"
              >
                <span class="text-white"
                  >{{ habit.completed }}/{{ habit.goal }}</span
                >
              </v-progress-circular>
            </div>
          </v-img>

          <!-- Description -->
          <v-card-text class="mt-4 text-body-2">{{
            habit.description
          }}</v-card-text>

          <!-- Actions -->
          <v-card-actions class="mt-auto d-flex justify-end">
            <v-btn
              icon="mdi-plus"
              :color="habit.completed >= habit.goal ? 'success' : 'error'"
              @click.stop="completeHabit(habit.id)"
            />
            <v-btn
              icon="mdi-delete"
              color="error"
              @click.stop="deleteHabit(habit.id)"
            />
            <v-btn
              icon="mdi-share-variant"
              color="primary"
              @click.stop="shareHabit(habit)"
            />
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.habit-card {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease;
  border: 2px solid transparent;
}
.theme--dark .habit-card {
  background: rgba(255, 255, 255, 0.02); /* darker glass for dark mode */
}
.habit-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.25);
}
.habit-complete {
  border-color: #4caf50;
  box-shadow: 0 0 16px rgba(76, 175, 80, 0.6);
}
.habit-incomplete {
  border-color: #f44336;
  box-shadow: 0 0 16px rgba(244, 67, 54, 0.6);
}
.habit-image {
  transition: transform 0.4s ease;
}
.habit-card:hover .habit-image {
  transform: scale(1.08);
}
.glass-ring {
  backdrop-filter: blur(6px);
}

/* Pulse animation for just-completed habits */
@keyframes pulseGlow {
  0% {
    box-shadow: 0 0 0 rgba(76, 175, 80, 0.6);
  }
  50% {
    box-shadow: 0 0 20px rgba(76, 175, 80, 0.9);
  }
  100% {
    box-shadow: 0 0 0 rgba(76, 175, 80, 0.6);
  }
}
.just-completed {
  animation: pulseGlow 1.5s ease-in-out;
}
</style>
