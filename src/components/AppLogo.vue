<template>
  <router-link class="app-logo" to="/">
    <span class="mark">法</span>
    <span class="name">智能法律咨询系统</span>
  </router-link>
</template>

<style scoped lang="scss">
.app-logo {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font-weight: 700;
  color: #1f2937;
}

.mark {
  display: grid;
  width: 34px;
  height: 34px;
  color: #fff;
  background: #1f6feb;
  border-radius: 8px;
  place-items: center;
}

.name {
  white-space: nowrap;
}
</style>
