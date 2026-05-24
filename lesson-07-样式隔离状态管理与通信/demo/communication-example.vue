<script setup>
defineProps({
  currentUser: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['logout', 'select-user'])
</script>

<template>
  <section class="remote-panel">
    <p>当前用户：{{ currentUser.name }}</p>
    <button @click="emit('select-user', currentUser)">选择用户</button>
    <button @click="emit('logout')">退出登录</button>
  </section>
</template>

<style scoped>
.remote-panel {
  border: 1px solid #ddd;
  padding: 16px;
}
</style>
