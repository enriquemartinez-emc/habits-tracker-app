<script setup>
const { user, logout } = useAuth();
const router = useRouter();
const drawer = ref(true);

async function handleLogout() {
  await logout();
  router.push("/dashboard");
}
</script>

<template>
  <v-app>
    <v-layout class="rounded rounded-md border">
      <v-navigation-drawer v-model="drawer" permanent>
        <template v-slot:prepend>
          <v-list-item
            lines="two"
            prepend-avatar="https://randomuser.me/api/portraits/men/81.jpg"
            subtitle="Logged in"
            :title="user.name"
          ></v-list-item>
        </template>

        <v-divider></v-divider>
        <v-list color="transparent" nav>
          <v-list-item
            prepend-icon="mdi-view-dashboard"
            title="Dashboard"
            link
          ></v-list-item>
          <v-list-item
            prepend-icon="mdi-account-box"
            title="Account"
            link
          ></v-list-item>
          <v-list-item
            prepend-icon="mdi-gavel"
            title="Admin"
            link
          ></v-list-item>
        </v-list>

        <template v-slot:append>
          <div class="pa-2">
            <v-btn color="primary" block @click="handleLogout"> Logout </v-btn>
          </div>
        </template>
      </v-navigation-drawer>

      <v-app-bar color="primary">
        <v-app-bar-nav-icon
          variant="text"
          @click.stop="drawer = !drawer"
        ></v-app-bar-nav-icon>
        <v-toolbar-title>Habits Tracker</v-toolbar-title>
      </v-app-bar>

      <v-main class="d-flex align-center justify-center">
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
