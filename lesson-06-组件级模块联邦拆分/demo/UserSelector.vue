<script setup>
const emit = defineEmits(['select'])

const users = [
  { id: '1', name: '张三' },
  { id: '2', name: '李四' }
]
</script>

<template>
  <section>
    <h3>远程用户选择器</h3>
    <button v-for="user in users" :key="user.id" @click="emit('select', user)">
      {{ user.name }}
    </button>
  </section>
</template>
