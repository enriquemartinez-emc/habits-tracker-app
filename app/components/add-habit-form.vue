<script setup>
const name = ref("");
const description = ref("");
const frequency = ref("");
const emit = defineEmits(["added"]);

const addHabit = async () => {
  await $fetch("/api/add-habit", {
    method: "POST",
    body: {
      name: name.value,
      description: description.value,
      frequency: frequency.value,
    },
  });
  name.value = "";
  description.value = "";
  frequency.value = "";
  emit("added");
};
</script>

<template>
  <v-form @submit.prevent="addHabit">
    <v-text-field v-model="name" label="Habit Name" required />
    <v-text-field v-model="description" label="Description" />
    <v-select
      v-model="frequency"
      :items="['Daily', 'Weekly', 'Monthly']"
      label="Frequency"
      required
    />
    <v-btn type="submit" color="primary">Add Habit</v-btn>
  </v-form>
</template>
