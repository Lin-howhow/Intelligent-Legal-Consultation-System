<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="page-header">
    <div>
      <h1>{{ title }}</h1>
      <p v-if="description">{{ description }}</p>
    </div>
    <slot />
  </section>
</template>

<style scoped lang="scss">
.page-header {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
}

h1 {
  margin: 0;
  font-size: 24px;
  line-height: 1.3;
}

p {
  max-width: 760px;
  margin: 8px 0 0;
  color: #6b7280;
  line-height: 1.7;
}
</style>
