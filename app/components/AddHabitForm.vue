<script setup>
const { data: preconfigured } = await useFetch("/api/habits/preconfigured");

const mode = ref("custom");
const selectedPreconfigured = ref(null);
const name = ref("");
const description = ref("");
const frequency = ref("diario");
const goal = ref(1);
const unit = ref("veces");

const units = [
  "veces",
  "minutos",
  "litros",
  "páginas",
  "kms",
  "pasos",
  "horas",
];

async function addHabit() {
  if (mode.value === "preconfigured" && selectedPreconfigured.value) {
    await $fetch("/api/habits", {
      method: "POST",
      body: {
        type: "preconfigured",
        habitId: selectedPreconfigured.value.id,
      },
    });
  } else {
    await $fetch("/api/habits", {
      method: "POST",
      body: {
        type: "custom",
        name: name.value,
        description: description.value,
        frequency: frequency.value,
        goal: goal.value,
        unit: unit.value,
      },
    });
  }

  await navigateTo("/");
}
</script>

<template>
  <v-container>
    <v-card elevation="2" max-width="600" mx-auto>
      <v-card-title>Agregue nuevo h&aacutebito</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="addHabit">
          <v-btn-toggle v-model="mode" mandatory class="mb-4">
            <v-btn value="custom">Personalizado</v-btn>
            <v-btn value="preconfigured">Predeterminado</v-btn>
          </v-btn-toggle>

          <div v-if="mode === 'preconfigured'">
            <v-select
              v-model="selectedPreconfigured"
              :items="preconfigured"
              item-title="name"
              item-value="id"
              label="Escoja un habito predeterminado"
              variant="outlined"
              return-object
              required
            />
          </div>

          <div v-else>
            <v-text-field
              v-model="name"
              label="Nombre"
              variant="outlined"
              required
            />
            <v-textarea
              v-model="description"
              label="Descripcion"
              variant="outlined"
              rows="2"
            />
            <v-select
              v-model="frequency"
              :items="['diario', 'semanal', 'mensual']"
              label="Frecuencia"
              variant="outlined"
              required
            />
            <v-text-field
              v-model.number="goal"
              label="Meta"
              type="number"
              min="1"
              variant="outlined"
              required
            />
            <v-select
              v-model="unit"
              :items="units"
              label="Unidad"
              variant="outlined"
              required
            />
          </div>

          <v-btn type="submit" color="primary" class="mt-4" block
            >Agregue H&aacutebito</v-btn
          >
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>
