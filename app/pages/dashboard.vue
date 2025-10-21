<script setup>
const { user, logout } = useAuth();
if (!user.value) await navigateTo("/login");

const { data: habits, refresh } = await useFetch("/api/habits");
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card title="Your Habits">
          <v-list>
            <v-list-item v-for="habit in habits" :key="habit.id">
              <v-list-item-title>{{ habit.name }}</v-list-item-title>
              <v-list-item-subtitle
                >{{ habit.frequency }} -
                {{ habit.description }}</v-list-item-subtitle
              >
            </v-list-item>
          </v-list>
        </v-card>
        <AddHabitForm @added="refresh" />
        <v-btn class="mt-4" color="error" @click="logout">Logout</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>
