<script setup>
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const props = defineProps({ habits: Array });

const data = computed(() => ({
  labels: props.habits.map((h) => h.name),
  datasets: [
    {
      label: "Completed",
      data: props.habits.map((h) => (h.completed ? 1 : 0)),
      backgroundColor: "#4caf50",
    },
  ],
}));
</script>

<template>
  <Bar :data="data" />
</template>
