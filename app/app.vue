<script lang="ts" setup>
const session = useUserSession()
async function logout() {
  await session.clear()
  await navigateTo('/auth/login')
}
</script>
<template>
  <UApp>
    <NuxtLayout>
      <nav class="h-14 px-10 flex align-center jutify-between">
        <h2>NAU</h2>
        <AuthState>
          <template #default="{ loggedIn }">
            <button v-if="loggedIn" @click="logout">Logout</button>
            <NuxtLink v-else to="/auth/login">Login</NuxtLink>
          </template>
        </AuthState>
      </nav>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
