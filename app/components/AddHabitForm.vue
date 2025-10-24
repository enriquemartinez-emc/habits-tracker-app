<script setup>
const name = ref("");
const description = ref("");
const frequency = ref("daily");
const goal = ref(1);
const unit = ref("times");

const units = ["times", "minutes", "liters", "pages", "kms", "steps", "hours"];

async function addHabit() {
  await $fetch("/api/habits ", {
    method: "POST",
    body: {
      name: name.value,
      description: description.value,
      frequency: frequency.value,
      goal: goal.value,
      unit: unit.value,
    },
  });

  await navigateTo("/dashboard");
}
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card class="pa-6" elevation="2" max-width="600" mx-auto>
          <v-card-title>Add New Habit</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="addHabit">
              <v-text-field
                v-model="name"
                label="Habit Name"
                variant="outlined"
                required
              />
              <v-textarea
                variant="outlined"
                v-model="description"
                label="Description"
                rows="2"
              />
              <v-select
                variant="outlined"
                v-model="frequency"
                label="Frequency"
                :items="['daily', 'weekly', 'monthly']"
                required
              />
              <v-text-field
                v-model.number="goal"
                label="Goal"
                type="number"
                min="1"
                variant="outlined"
                required
              />
              <v-select
                variant="outlined"
                v-model="unit"
                label="Unit"
                :items="units"
                required
              />
              <v-btn type="submit" color="primary" class="mt-4" block>
                Add Habit
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
