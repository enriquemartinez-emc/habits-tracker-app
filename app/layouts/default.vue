<script setup>
const { clear, user } = useUserSession();
const theme = useTheme();
const isDarkTheme = computed(() => theme.current.value.dark);
const TEST_MODE = useRuntimeConfig().public.testMode;

onNuxtReady(() => {
  const updateTheme = () => {
    if (TEST_MODE) {
      // Flip every minute
      theme.change(isDarkTheme.value ? "light" : "dark");
    } else {
      // Real clock mode
      const hour = new Date().getHours();
      theme.change(hour >= 18 || hour < 6 ? "dark" : "light");
    }
  };

  //updateTheme();
  setInterval(updateTheme, 60 * 1000);
});

const drawer = ref(true);

async function handleLogout() {
  await clear();
  await navigateTo("/login");
}
</script>

<template>
  <v-app>
    <v-layout class="rounded rounded-md border">
      <v-app-bar color="primary">
        <v-app-bar-nav-icon
          variant="text"
          @click.stop="drawer = !drawer"
        ></v-app-bar-nav-icon>
        <v-toolbar-title>Habits Tracker</v-toolbar-title>

        <v-btn icon @click="theme.toggle()">
          <v-icon>{{
            isDarkTheme ? "mdi-white-balance-sunny" : "mdi-moon-waning-crescent"
          }}</v-icon>
          <v-tooltip activator="parent" location="bottom"
            >Change theme</v-tooltip
          >
        </v-btn>
      </v-app-bar>

      <AuthState v-slot="{ loggedIn }">
        <v-navigation-drawer v-model="drawer">
          <v-list nav>
            <v-list-item
              prepend-icon="mdi-view-dashboard"
              title="Dashboard"
              to="/"
              link
            ></v-list-item>
            <v-list-item
              prepend-icon="mdi-list-status"
              title="Habits"
              to="/habits"
              link
            ></v-list-item>
          </v-list>

          <template v-slot:append>
            <v-divider></v-divider>
            <div class="pa-2">
              <v-list-item
                v-if="loggedIn"
                lines="two"
                subtitle="Logged in"
                :title="user.name"
              >
                <template v-slot:prepend>
                  <v-avatar color="primary">
                    <v-icon color="white">mdi-account</v-icon>
                  </v-avatar>
                </template>
                <template v-slot:append>
                  <v-btn variant="text" icon @click="handleLogout">
                    <v-icon>mdi-logout</v-icon>
                    <v-tooltip activator="parent" location="bottom"
                      >Logout</v-tooltip
                    >
                  </v-btn>
                </template></v-list-item
              >
            </div>
          </template>
        </v-navigation-drawer>
      </AuthState>

      <v-main class="d-flex justify-center">
        <v-container>
          <v-row>
            <v-col cols="12">
              <slot />
            </v-col>
          </v-row>
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>
