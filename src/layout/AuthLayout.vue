<script setup lang="ts">
import AppLogo from '../components/AppLogo.vue'
</script>

<template>
  <div class="auth-layout">
    <div class="auth-shell">
      <AppLogo />
      <router-view />
    </div>
  </div>
</template>

<style scoped lang="scss">
.auth-layout {
  display: grid;
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #f7fafc 0%, #eaf2fb 100%);
  place-items: center;
}

.auth-shell {
  display: flex;
  width: min(420px, 100%);
  flex-direction: column;
  gap: 20px;
}
</style>
